<script lang="ts">
  import { pickDirectory } from '#lib/util/pick-directory.js';
  import { Settings } from '@lucide/svelte';
  import { onMount } from 'svelte';

  const { ipcRenderer } = window.electron;

  let dialog: HTMLDialogElement | undefined;
  let presetsDir = $state('');
  let penumbraDir = $state('');

  onMount(() => {
    ipcRenderer.invoke('store:get', 'presetsDir').then(v => presetsDir = v);
    ipcRenderer.invoke('store:get', 'penumbraDir').then(v => penumbraDir = v);
  });

  function open() {
    if (dialog) {
      dialog.showModal();
    }
  }

  async function pickPresetDir() {
    const dir = await pickDirectory();
    if (dir) {
      presetsDir = dir;
      ipcRenderer.send('store:set', 'presetsDir', dir);
    }
  }

  async function pickPenumbraDir() {
    const dir = await pickDirectory();
    if (dir) {
      penumbraDir = dir;
      ipcRenderer.send('store:set', 'penumbraDir', dir);
    }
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
        <p>
          {#if presetsDir}
            {presetsDir}
          {:else}
            <span class="not-set">(None set)</span>
          {/if}
        </p>
        <div>
          <button
            class="btn"
            onclick={() => pickPresetDir()}
          >
            Set
          </button>
        </div>

        <p>Penumbra dir</p>
        <p>
          {#if penumbraDir}
            {penumbraDir}
          {:else}
            <span class="not-set">(None set)</span>
          {/if}
        </p>
        <div>
          <button
            class="btn"
            onclick={() => pickPenumbraDir()}
          >
            Set
          </button>
        </div>
      </div>
    </div>

    <form class="actions" method="dialog">
      <button class="btn btn-primary">Done</button>
    </form>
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

  div, p {
    @apply outline-2 outline-red-300;
    @apply items-center;
  }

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
