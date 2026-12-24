<script lang="ts">
  import ModMetaPreview from '#lib/components/ModMetaPreview.svelte';
  import SettingsModal from '#lib/components/SettingsModal.svelte';
  import GithubIcon from '#lib/assets/github-light.svg';

  import type { FullParsedPreset } from '#types/preset.d.ts';

  import './app.css';
  import PresetPreview from '#lib/components/PresetPreview.svelte';

  const { ipcRenderer } = window.electron;

  let presets = $state(ipcRenderer.invoke('presets:list'));
  let filterPresets = $state(true);

  function maybeListPreset(presetPath: string) {
    if (filterPresets) {
      const components = presetPath.split('/');
      return components.every(c => !c.startsWith('_'));
    }

    return true;
  }

  function listPresets() {
    console.info('listing presets');
    presets = ipcRenderer.invoke('presets:list');
  }

  let selectedPreset = $state('');
  function onPresetSelect() {
    loadPreset();
  }

  let currentPreset: FullParsedPreset | null = $state(null);
  let modMeta: Record<string, any> | null = $state(null);
  async function loadPreset() {
    console.info('invoking preset:load and modmeta:generate', selectedPreset);
    currentPreset = await ipcRenderer.invoke('preset:load-recursive', selectedPreset);
    modMeta = await ipcRenderer.invoke('modmeta:generate', $state.snapshot(currentPreset).preset);
  }

  let requestFullRedraw = $state(false);
  let runnerStatus = $state('idle');
  let runnerError = $state('');
  let runResult: any = $state(null);
  async function runAll() {
    runnerStatus = 'running';
    runnerError = '';

    try {
      const result = await ipcRenderer.invoke(
        'catskin:run',
        $state.snapshot(currentPreset),
        $state.snapshot(modMeta),
        requestFullRedraw,
      );

      runnerStatus = 'success';
      runResult = result;
    } catch (e) {
      runnerStatus = 'error';
      runnerError = 'Nope';
      console.error(e);
    }
  }
</script>

<svelte:head>
  <title>CatSkin</title>
</svelte:head>

<div class="flex flex-col">
  <main>
    <h1 class="text-3xl text-center font-bold">
      Welcome to CatSkin!
    </h1>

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
              {#if maybeListPreset(preset.relativePath)}
                <option value={preset.fullPath}>
                  {preset.relativePath}
                </option>
              {/if}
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

        <label class="text-sm">
          <input type="checkbox" class="checkbox checkbox-secondary" bind:checked={filterPresets}>
          Filter
        </label>
      </div>
    </div>

    {#if currentPreset}
      <div class="preset px-4">
        <div class="preset-tools float-right">
          <div class="text-right mb-4">
            <button class="btn btn-xs btn-primary" onclick={() => loadPreset()}>
              Reload preset
            </button>
            {#if modMeta}
              <ModMetaPreview data={modMeta}/>
            {/if}
          </div>

          <div class="build-buttons text-right">
            <button
              class={
                [
                  'btn btn-primary btn-sm outline-2 mr-2',
                  runnerStatus === 'success' && 'outline-green-800'
                ]
              }
              onclick={() => { requestFullRedraw = false; runAll() }}
              disabled={runnerStatus === 'running'}
            >
              Build and apply
            </button>

            <button
              class={
                [
                  'btn btn-accent btn-sm outline-2',
                  runnerStatus === 'success' && 'outline-green-800'
                ]
              }
              onclick={() => { requestFullRedraw = true; runAll() }}
              disabled={runnerStatus === 'running'}
            >
              With full redraw
            </button>

            <br/>

            {#if runnerError}
              <span class="text-red-700">{runnerError}</span>
            {/if}
          </div>
        </div>

        <PresetPreview data={currentPreset}/>
      </div>
    {/if}
  </main>

  <footer class="font-bold text-center">
    Made by Skia
    <a href="https://github.com/BlueSkia/CatSkinApp" class="badge badge-secondary px-1">
      <img src={GithubIcon} alt="Github" class="badge-icon">
      Github
    </a>
  </footer>
</div>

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

.badge-icon {
  height: 16px;
  width: 16px;
}
</style>
