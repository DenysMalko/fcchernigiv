<?php
declare(strict_types=1);

/**
 * Simple ZIP deploy for shared hosting.
 * Upload dist.zip to /_deploy/dist.zip (via FTP), then POST to this script.
 *
 * Security:
 *  - Only accepts POST
 *  - Requires X-Deploy-Token header (constant-time compare)
 */

const DEPLOY_TOKEN = 'gYTJVrcaUgt9GUhgzwdTTdk10UAptEOibJjze5vsFDFUSsSUYs3dMMT0aj9aXZrP';
const DEPLOY_DIR   = __DIR__ . '/_deploy';
const ZIP_NAME     = 'dist.zip';

const KEEP_PATHS = [
  '_deploy',         // keep deploy dir
  'deploy.php',      // keep this script
  '.htaccess',       // keep htaccess if you have it
  'robots.txt',      // optional
  'sitemap.xml',     // optional
];

function fail(int $code, string $message): void {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode(['ok' => false, 'error' => $message], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  exit;
}

function ok(array $data = []): void {
  http_response_code(200);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode(['ok' => true] + $data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  exit;
}

function timingSafeEquals(string $a, string $b): bool {
  if (strlen($a) !== strlen($b)) return false;
  return hash_equals($a, $b);
}

function rrmdir(string $dir): void {
  if (!is_dir($dir)) return;
  $it = new RecursiveIteratorIterator(
    new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS),
    RecursiveIteratorIterator::CHILD_FIRST
  );
  foreach ($it as $file) {
    $path = $file->getPathname();
    if ($file->isDir()) @rmdir($path);
    else @unlink($path);
  }
  @rmdir($dir);
}

function copyDir(string $src, string $dst): void {
  $it = new RecursiveIteratorIterator(
    new RecursiveDirectoryIterator($src, FilesystemIterator::SKIP_DOTS),
    RecursiveIteratorIterator::SELF_FIRST
  );
  foreach ($it as $file) {
    $from = $file->getPathname();
    $rel  = substr($from, strlen($src) + 1);
    $to   = rtrim($dst, '/') . '/' . $rel;

    if ($file->isDir()) {
      if (!is_dir($to) && !mkdir($to, 0755, true)) {
        fail(500, "Cannot create dir: {$to}");
      }
    } else {
      $parent = dirname($to);
      if (!is_dir($parent) && !mkdir($parent, 0755, true)) {
        fail(500, "Cannot create dir: {$parent}");
      }
      if (!copy($from, $to)) {
        fail(500, "Cannot copy file to: {$to}");
      }
    }
  }
}

function shouldKeep(string $basename): bool {
  return in_array($basename, KEEP_PATHS, true);
}

// ---- main ----
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  fail(405, 'Method Not Allowed');
}

$token = $_SERVER['HTTP_X_DEPLOY_TOKEN'] ?? '';
if (!timingSafeEquals($token, DEPLOY_TOKEN)) {
  fail(401, 'Unauthorized');
}

if (!is_dir(DEPLOY_DIR) && !mkdir(DEPLOY_DIR, 0755, true)) {
  fail(500, 'Cannot create _deploy directory');
}

$zipPath = DEPLOY_DIR . '/' . ZIP_NAME;
if (!is_file($zipPath)) {
  fail(400, "ZIP not found at {$zipPath}. Upload it first via FTP.");
}

$tmpDir = DEPLOY_DIR . '/tmp_' . date('Ymd_His') . '_' . bin2hex(random_bytes(4));
if (!mkdir($tmpDir, 0755, true)) {
  fail(500, 'Cannot create temp dir');
}

$zip = new ZipArchive();
if ($zip->open($zipPath) !== true) {
  rrmdir($tmpDir);
  fail(400, 'Cannot open ZIP (corrupted?)');
}

if (!$zip->extractTo($tmpDir)) {
  $zip->close();
  rrmdir($tmpDir);
  fail(500, 'Failed to extract ZIP');
}
$zip->close();

/**
 * dist.zip should contain the CONTENTS of dist/:
 *  - index.html
 *  - _nuxt/
 *  - assets/ ...
 */
$srcRoot = $tmpDir;

// Safety check: must contain index.html
if (!is_file($srcRoot . '/index.html')) {
  rrmdir($tmpDir);
  fail(400, 'Extracted ZIP does not contain index.html at root. Ensure you zipped dist/ contents, not dist folder itself.');
}

// Clean target webroot except KEEP_PATHS
$target = __DIR__;
$items = scandir($target);
if ($items === false) {
  rrmdir($tmpDir);
  fail(500, 'Cannot scan target dir');
}

foreach ($items as $item) {
  if ($item === '.' || $item === '..') continue;
  if (shouldKeep($item)) continue;

  $path = $target . '/' . $item;
  if (is_dir($path)) rrmdir($path);
  else @unlink($path);
}

// Copy new build to webroot
copyDir($srcRoot, $target);

// Cleanup
@unlink($zipPath);
rrmdir($tmpDir);

ok(['message' => 'Deployed successfully']);