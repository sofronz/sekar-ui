@props(['label' => null])

<label class="k-switch">
    <input type="checkbox" role="switch" {{ $attributes->class(['k-switch__input']) }}>
    <span class="k-switch__track" aria-hidden="true">
        <span class="k-switch__thumb"></span>
    </span>
    @if ($label)
        <span class="k-switch__label">{{ $label }}</span>
    @endif
    {{ $slot }}
</label>
