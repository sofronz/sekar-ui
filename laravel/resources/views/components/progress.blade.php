@props(['value' => 0, 'showValue' => false])

@php
    $percent = max(0, min(100, (int) $value));
@endphp

<div {{ $attributes->class(['k-progress']) }}>
    <div class="k-progress__track" role="progressbar" aria-valuenow="{{ $percent }}" aria-valuemin="0" aria-valuemax="100">
        <div class="k-progress__bar" style="width: {{ $percent }}%"></div>
    </div>
    @if ($showValue)
        <span class="k-progress__value">{{ $percent }}%</span>
    @endif
</div>
