<?php

return [

<<<<<<< Updated upstream
    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure your settings for cross-origin resource sharing
    | or "CORS". This determines what cross-origin operations may execute
    | in web browsers. You are free to adjust these settings as needed.
    |
    | To learn more: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    |
    */

=======
>>>>>>> Stashed changes
    'paths' => ['api/*', 'sanctum/csrf-cookie', 'auth/*'],

    'allowed_methods' => ['*'],

<<<<<<< Updated upstream
    'allowed_origins' => ['http://localhost:8080'],
=======
    // allow both localhost and 127.0.0.1 on port 8080
    'allowed_origins' => [
        'http://localhost:8080',
        'http://127.0.0.1:8080',
    ],
>>>>>>> Stashed changes

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,
<<<<<<< Updated upstream

=======
>>>>>>> Stashed changes
];
