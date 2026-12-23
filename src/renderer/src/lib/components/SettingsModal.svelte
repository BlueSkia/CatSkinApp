<script lang="ts">
  import { pickDirectory } from '#lib/util/pick-directory.js';
  import { Settings } from '@lucide/svelte';
  import { onMount } from 'svelte';
  import HealthCheck from './HealthCheck.svelte';

  type Props = {
    onSettingsDone?: () => void,
  };

  const { ipcRenderer } = window.electron;

  const {
    onSettingsDone = () => {},
  }: Props = $props();

  let dialog: HTMLDialogElement | undefined;
  let presetsDir = $state('');
  let assetsDir = $state('');
  let penumbraDir = $state('');
  let generatedModName = $state(''); // WIP

  onMount(() => {
    ipcRenderer.invoke('store:get', 'presetsDir').then(v => presetsDir = v);
    ipcRenderer.invoke('store:get', 'assetsDir').then(v => assetsDir = v);
    ipcRenderer.invoke('store:get', 'penumbraDir').then(v => penumbraDir = v);
    ipcRenderer.invoke('store:get', 'generatedModName').then(v => generatedModName = v);
  });

  async function pickPresetDir() {
    const dir = await pickDirectory();
    if (dir) {
      presetsDir = dir;
      ipcRenderer.send('store:set', 'presetsDir', dir);
    }
  }

  async function pickAssetsDir() {
    const dir = await pickDirectory();
    if (dir) {
      assetsDir = dir;
      ipcRenderer.send('store:set', 'assetsDir', dir);
    }
  }

  async function pickPenumbraDir() {
    const dir = await pickDirectory();
    if (dir) {
      penumbraDir = dir;
      ipcRenderer.send('store:set', 'penumbraDir', dir);
    }
  }

  let showHealthCheck = $state(false);

  function open() {
    dialog?.showModal();
    showHealthCheck = true;
  }

  function close() {
    dialog?.close();
    setTimeout(() => showHealthCheck = false, 250);
    onSettingsDone();
  }
</script>

<div class="fab">
  <button
    class="btn btn-lg btn-circle btn-primary"
    onclick={() => open()}
  >
    <Settings />
  </button>
</div>

<dialog class="modal" bind:this={dialog}>
  <div class="modal-box">
    <h3>Settings</h3>

    <div class="modal-contents">
      <div class="settings-grid">
        <p>Presets dir</p>
        <p class="text-sm">
          {#if presetsDir}
            {presetsDir}
          {:else}
            <span class="not-set">(None set)</span>
          {/if}
        </p>
        <div>
          <button
            class="btn btn-secondary"
            onclick={() => pickPresetDir()}
          >
            Set
          </button>
        </div>

        <p>Assets dir</p>
        <p class="text-sm">
          {#if assetsDir}
            {assetsDir}
          {:else}
            <span class="not-set">(None set)</span>
          {/if}
        </p>
        <div>
          <button
            class="btn btn-secondary"
            onclick={() => pickAssetsDir()}
          >
            Set
          </button>
        </div>

        <p>Penumbra dir</p>
        <p class="text-sm">
          {#if penumbraDir}
            {penumbraDir}
          {:else}
            <span class="not-set">(None set)</span>
          {/if}
        </p>
        <div>
          <button
            class="btn btn-secondary"
            onclick={() => pickPenumbraDir()}
          >
            Set
          </button>
        </div>
      </div>

      {#if showHealthCheck}
        <HealthCheck/>
      {/if}
    </div>

    <div class="actions">
      <button
        class="btn btn-primary"
        onclick={() => close()}
      >
        Done
      </button>
    </div>
  </div>
</dialog>

<style lang="postcss">
@reference "tailwindcss";

h3 {
  @apply text-center text-lg font-bold;
}

.modal-box {
  @apply max-w-4xl;
}

.modal-contents {
  @apply my-4 py-4;
}

.settings-grid {
  @apply grid gap-y-2;
  grid-template-columns: 2fr 9fr 1fr;

  div:nth-child(3n) {
    @apply text-right;
  }
}

.not-set {
  @apply opacity-50 italic;
}

.actions {
  @apply flex justify-end;

  button {
    @apply ml-4;
  }
}
</style>
