<?php
declare(strict_types=1);

/**
 * HTTP ZIP deploy for shared hosting.
 * GitHub Actions uploads dist.zip via multipart/form-data (field name: "file")
 * Then this script unzips and swaps webroot.
 */

const DEPLOY_TOKEN = 'OURbmRKSHR4wrpqEQhueRItERbvEGtKKQM0hwDoUzzzA3t3UpAWxDaLZMkhL00Zd';
const DEPLOY_DIR   = __DIR__ . '/_deploy';
const ZIP_NAME     = 'dist.zip';

const KEEP_PATHS = [
  '_deploy',
  'deploy.php',
  '.htaccess',
  'robots.txt',
  'sitemap.xml',
];

function jsonOut(int $code, array $payload): void {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  exit;
}

function fail(int $code, string $message): void {
  jsonOut($code, ['ok' => false, 'error' => $message]);
}

function ok(array $data = []): void {
  jsonOut(200, ['ok' => true] + $data);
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

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  fail(405, 'Method Not Allowed');
}

$token = $_SERVER['HTTP_X_DEPLOY_TOKEN'] ?? '';
if (!timingSafeEquals($token, DEPLOY_TOKEN)) {
  fail(401, 'Unauthorized');
}

if (!extension_loaded('zip')) {
  fail(500, 'PHP zip extension is not enabled on server');
}

if (!is_dir(DEPLOY_DIR) && !mkdir(DEPLOY_DIR, 0755, true)) {
  fail(500, 'Cannot create _deploy directory');
}

// Expect multipart upload: field name "file"
if (empty($_FILES['file']) || !is_array($_FILES['file'])) {
  fail(400, 'No file uploaded. Use multipart field name "file".');
}

$f = $_FILES['file'];
if (($f['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
  fail(400, 'Upload error code: ' . (string)($f['error'] ?? 'unknown'));
}

$tmpName = (string)$f['tmp_name'];
$zipPath = DEPLOY_DIR . '/' . ZIP_NAME;

// Move uploaded file into deploy dir
if (!move_uploaded_file($tmpName, $zipPath)) {
  fail(500, 'Failed to move uploaded file');
}

// Extract
$tmpDir = DEPLOY_DIR . '/tmp_' . date('Ymd_His') . '_' . bin2hex(random_bytes(4));
if (!mkdir($tmpDir, 0755, true)) {
  @unlink($zipPath);
  fail(500, 'Cannot create temp dir');
}

$zip = new ZipArchive();
if ($zip->open($zipPath) !== true) {
  rrmdir($tmpDir);
  @unlink($zipPath);
  fail(400, 'Cannot open ZIP (corrupted?)');
}

if (!$zip->extractTo($tmpDir)) {
  $zip->close();
  rrmdir($tmpDir);
  @unlink($zipPath);
  fail(500, 'Failed to extract ZIP');
}
$zip->close();

// ZIP must contain dist contents at root
if (!is_file($tmpDir . '/index.html')) {
  rrmdir($tmpDir);
  @unlink($zipPath);
  fail(400, 'ZIP root must contain index.html. Zip the CONTENTS of dist/, not the dist folder.');
}

// Clean webroot except KEEP_PATHS
$target = __DIR__;
$items = scandir($target);
if ($items === false) {
  rrmdir($tmpDir);
  @unlink($zipPath);
  fail(500, 'Cannot scan target dir');
}

foreach ($items as $item) {
  if ($item === '.' || $item === '..') continue;
  if (shouldKeep($item)) continue;

  $path = $target . '/' . $item;
  if (is_dir($path)) rrmdir($path);
  else @unlink($path);
}

// Copy new build in place
copyDir($tmpDir, $target);

// Cleanup
rrmdir($tmpDir);
@unlink($zipPath);

ok(['message' => 'Deployed successfully']);