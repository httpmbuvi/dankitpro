<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$jsonFile = 'testimonials.json';

// Initialize the JSON file with default data if it doesn't exist
if (!file_exists($jsonFile)) {
    $defaultData = [
        [
            'client_name' => 'Sarah Johnson',
            'company' => 'Tech Innovators',
            'rating' => 5,
            'content' => 'Dankit-Pro transformed our online presence. Absolutely phenomenal work!',
            'photo_path' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&q=80'
        ],
        [
            'client_name' => 'Mark Davis',
            'company' => 'Creative Solutions',
            'rating' => 5,
            'content' => 'Their attention to detail and design aesthetics are unmatched.',
            'photo_path' => 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=60&q=80'
        ]
    ];
    file_put_contents($jsonFile, json_encode($defaultData));
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Read testimonials
    $data = file_get_contents($jsonFile);
    echo json_encode(['success' => true, 'data' => json_decode($data)]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Write new testimonial or update list
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (isset($input['action']) && $input['action'] === 'delete') {
        // Handle deletion from Admin
        $index = $input['index'];
        $data = json_decode(file_get_contents($jsonFile), true);
        if (isset($data[$index])) {
            array_splice($data, $index, 1);
            file_put_contents($jsonFile, json_encode($data));
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['success' => false, 'error' => 'Index not found']);
        }
        exit;
    }

    if (isset($input['client_name']) && isset($input['content'])) {
        // Add new testimonial
        $data = json_decode(file_get_contents($jsonFile), true);
        $data[] = [
            'client_name' => htmlspecialchars($input['client_name']),
            'company' => htmlspecialchars($input['company'] ?? ''),
            'rating' => (int)$input['rating'],
            'content' => htmlspecialchars($input['content']),
            'photo_path' => 'https://via.placeholder.com/60'
        ];
        file_put_contents($jsonFile, json_encode($data));
        echo json_encode(['success' => true]);
        exit;
    }

    echo json_encode(['success' => false, 'error' => 'Invalid data']);
    exit;
}
?>
