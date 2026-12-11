<script lang="ts">
  import { Plus } from '@lucide/svelte';
  import SettingsModal from '#lib/components/SettingsModal.svelte';

  import './app.css';

  const { ipcRenderer } = window.electron;

  let presets = $state(ipcRenderer.invoke('presets:list'));

  function listPresets() {
    console.info('listing presets');
    presets = ipcRenderer.invoke('presets:list');
  }

  let selectedPreset = $state('');
  function onPresetSelect() {
    loadPreset();
  }

  let currentPreset: Record<string, any> | null = $state(null);
  async function loadPreset() {
    console.info('invoking preset:load', selectedPreset);
    currentPreset = await ipcRenderer.invoke('preset:load', selectedPreset);
    modMeta = null;
  }

  let modMeta: Record<string, any> | null = $state(null);
  async function previewModMeta() {
    console.info('invoking modmeta:generate');
    modMeta = await ipcRenderer.invoke('modmeta:generate', $state.snapshot(currentPreset).preset);
  }
</script>

<svelte:head>
  <title>CatSkin</title>
</svelte:head>

<main>
  <div class="preset-list">
    {#await presets then presetList}
      <div>
        <select
          class="select select-sm select-primary w-full"
          bind:value={selectedPreset}
          onchange={() => onPresetSelect()}
        >
          <option value="" disabled>Select a preset...</option>
          {#each presetList as preset}
            <option value={preset.fullPath}>
              {preset.relativePath}
            </option>
          {/each}
        </select>
      </div>
    {:catch}
      <div class="alert alert-warning" role="alert">
        <span>No presets found!</span>
      </div>
    {/await}

    <div>
      <button class="btn btn-sm btn-accent" onclick={() => listPresets()}>
        Rescan presets
      </button>
    </div>
  </div>

  {#if currentPreset}
    <div class="grid grid-cols-2">
      <div class="preset">
        <button class="btn btn-sm btn-primary" onclick={() => loadPreset()}>
          Reload preset
        </button>
        <!-- {#if currentPreset.preset.body?.diffuse?.base}
          <p>
            <img src={`asset:body/base/${currentPreset.preset.body.diffuse.base}`} alt="Meow"/>
          </p>
        {/if} -->
        <pre class="text-sm">{JSON.stringify(currentPreset, null, 2)}</pre>
        <!-- <button class="btn btn-sm btn-secondary">
          <Plus size={16} />
          Add to mod
        </button> -->
      </div>

      <div class="preview-mod-meta">
        <div>
          <button class="btn btn-primary" onclick={() => previewModMeta()}>Preview mod meta</button>
        </div>

        {#if modMeta}
          <pre class="text-sm">{modMeta}</pre>
        {/if}
      </div>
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

<SettingsModal onSettingsDone={() => listPresets()} />

<style lang="postcss">
@reference "tailwindcss";

.preset-list {
  @apply mx-auto my-4 text-center;
  @apply flex justify-center;

  div:first-child {
    @apply w-sm mr-4;
  }
}

.build-buttons {
  @apply text-center;
}
</style>
