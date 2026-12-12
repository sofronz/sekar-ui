@props(['variant' => 'primary', 'size' => 'md', 'type' => 'button'])

<button type="{{ $type }}" {{ $attributes->class(['k-btn', "k-btn--{$variant}", "k-btn--{$size}"]) }}>
    {{ $slot }}
</button>
