<script lang="ts">
  import { Plus } from '@lucide/svelte';
  import './app.css';
  import SettingsModal from '#lib/components/SettingsModal.svelte';

  let presetFile = $state('');

  let presetContents = $state(`[meta]
name = 'Miqote F2'
gender = 'f'
race = 'miqote'

[asymface]
face = 2

[asymface.normal]
base = 'miqote/f002.png'

[asymface.mask]
base = 'miqote/mask.png'
`);
</script>

<svelte:head>
  <title>CatSkin</title>
</svelte:head>

<main>
  <div class="preset-picker">
    {#if presetFile}
      <strong>{presetFile}</strong>
      <button onclick={() => presetFile = 'redcat.toml'}>
        Select a new preset
      </button>
    {:else}
      <button onclick={() => presetFile = 'skia.toml'}>
        Select a preset
      </button>
    {/if}
  </div>

  {#if presetFile}
    <div class="preset">
      <pre>{presetContents}</pre>
      <button class="btn btn-sm btn-secondary">
        <Plus size={16} />
        Add to mod
      </button>
    </div>

    <div class="build-buttons">
      <label class="label">
        <input type="checkbox" class="checkbox">
        Full redraw
      </label>
      <button class="btn btn-primary">Apply</button>
    </div>
  {/if}
</main>

<SettingsModal/>

<style lang="postcss">
@reference "tailwindcss";

.preset-picker {
  @apply m-auto text-center;
}

.build-buttons {
  @apply text-center;
}
</style>
