@props(['label', 'value', 'trend' => null])

<div {{ $attributes->class(['k-metric-card']) }}>
    <p class="k-metric-card__label">{{ $label }}</p>
    <p class="k-metric-card__value">{{ $value }}</p>
    @if ($trend)
        <span class="k-metric-card__trend">{{ $trend }}</span>
    @endif
    {{ $slot }}
</div>
