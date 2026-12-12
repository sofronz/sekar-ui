<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" data-theme="light">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? 'Karina' }}</title>
    {{-- tokens.css + glass.css dari paket npm @karina/tokens & @karina/glass --}}
    <link rel="stylesheet" href="{{ asset('vendor/karina/tokens.css') }}">
    <link rel="stylesheet" href="{{ asset('vendor/karina/glass.css') }}">
    <link rel="stylesheet" href="{{ asset('vendor/karina/karina.css') }}">
</head>
<body>
    <main class="k-app">
        {{ $slot }}
    </main>
</body>
</html>
