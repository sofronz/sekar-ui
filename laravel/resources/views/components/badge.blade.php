@props(['variant' => 'neutral'])

<span {{ $attributes->class(['k-badge', "k-badge--{$variant}"]) }}>
    {{ $slot }}
</span>
