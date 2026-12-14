@props(['for' => null])

<label @if ($for) for="{{ $for }}" @endif {{ $attributes->class(['k-label']) }}>
    {{ $slot }}
</label>
