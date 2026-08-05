<?php

declare(strict_types=1);

$root = dirname(__DIR__);
$requiredFiles = [
    'index.html', 'css/style.css', 'js/app.js', 'js/canvas.js',
    'js/template.js', 'js/upload.js', 'js/text.js', 'js/objects.js',
    'js/layers.js', 'js/export.js', 'js/utils.js', 'README.md',
    'ROADMAP.md', 'TESTING.md',
];

$errors = [];
foreach ($requiredFiles as $file) {
    if (!is_file($root . DIRECTORY_SEPARATOR . $file)) {
        $errors[] = "Missing required file: {$file}";
    }
}

$index = (string) @file_get_contents($root . '/index.html');
foreach (['fabric@6.7.1', 'designer-canvas', 'image-upload', 'layers-list', 'export-button'] as $value) {
    if (!str_contains($index, $value)) $errors[] = "index.html is missing: {$value}";
}

$javascript = '';
foreach (glob($root . '/js/*.js') ?: [] as $file) $javascript .= file_get_contents($file) . "\n";

foreach (['Konva', 'fabric.Canvas', 'fabric.Image'] as $forbidden) {
    if (str_contains($javascript, $forbidden)) $errors[] = "Forbidden API found: {$forbidden}";
}

if (substr_count($javascript, 'new Canvas(') !== 1) {
    $errors[] = 'The project must create exactly one Fabric Canvas instance.';
}

if ($errors) {
    fwrite(STDERR, "Smoke test failed:\n- " . implode("\n- ", $errors) . "\n");
    exit(1);
}

echo "Smoke test passed: project structure and Fabric.js 6 constraints are valid.\n";
