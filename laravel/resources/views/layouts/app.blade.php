<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? 'Sekar' }}</title>
    {{-- tokens.css + surface.css dari paket npm @sekar/tokens & @sekar/surface --}}
    <link rel="stylesheet" href="{{ asset('vendor/sekar/tokens.css') }}">
    <link rel="stylesheet" href="{{ asset('vendor/sekar/surface.css') }}">
    <link rel="stylesheet" href="{{ asset('vendor/sekar/sekar.css') }}">
</head>
<body>
    <main class="k-app">
        {{ $slot }}
    </main>
</body>
</html>
