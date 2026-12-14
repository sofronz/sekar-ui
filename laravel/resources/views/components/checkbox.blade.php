@props(['label' => null])

<label class="k-checkbox">
    <input type="checkbox" {{ $attributes->class(['k-checkbox__input']) }}>
    <span class="k-checkbox__box" aria-hidden="true"></span>
    @if ($label)
        <span class="k-checkbox__label">{{ $label }}</span>
    @endif
    {{ $slot }}
</label>
