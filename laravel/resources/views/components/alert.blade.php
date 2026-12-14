@props(['tone' => 'info', 'title' => null])

<div role="alert" {{ $attributes->class(['k-alert', "k-alert--{$tone}"]) }}>
    @if ($title)
        <p class="k-alert__title">{{ $title }}</p>
    @endif
    <div class="k-alert__body">{{ $slot }}</div>
</div>
