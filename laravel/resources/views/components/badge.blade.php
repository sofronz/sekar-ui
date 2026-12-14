@props(['variant' => 'neutral', 'size' => 'md'])

<span {{ $attributes->class(['k-badge', "k-badge--{$variant}", $size === 'sm' ? 'k-badge--sm' : null]) }}>
    {{ $slot }}
</span>
