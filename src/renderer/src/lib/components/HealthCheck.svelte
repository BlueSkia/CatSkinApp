<script lang="ts">
  const { ipcRenderer } = window.electron;

  let magickHealth = ipcRenderer.invoke('health:magick');
  let texconvHealth = ipcRenderer.invoke('health:texconv');
  let penumbraHealth = ipcRenderer.invoke('health:penumbra');

  function recheckMagick() {
    magickHealth = ipcRenderer.invoke('health:magick');
  }

  function recheckTexconv() {
    texconvHealth = ipcRenderer.invoke('health:texconv');
  }

  function recheckPenumbra() {
    penumbraHealth = ipcRenderer.invoke('health:penumbra');
  }
</script>

<p>
  ImageMagick installed:

  {#await magickHealth}
    <span class="font-bold text-neutral-500">Checking...</span>
  {:then}
    <span class="font-bold text-green-800">YES</span>
  {:catch}
    <span class="font-bold text-red-800">NO</span>
  {/await}
  <button
    class="btn btn-sm btn-info"
    onclick={() => recheckMagick()}
  >
    Recheck
  </button>
</p>

<p>
  Texconv exists:

  {#await texconvHealth}
    <span class="font-bold text-neutral-500">Checking...</span>
  {:then}
    <span class="font-bold text-green-800">YES</span>
  {:catch}
    <span class="font-bold text-red-800">NO</span>
  {/await}
  <button
    class="btn btn-sm btn-info"
    onclick={() => recheckTexconv()}
  >
    Recheck
  </button>
</p>

<p>
  Penumbra status:

  {#await penumbraHealth}
    <span class="font-bold text-neutral-500">Checking...</span>
  {:then}
    <span class="font-bold text-green-800">YES</span>
  {:catch}
    <span class="font-bold text-red-800">NO</span>
  {/await}
  <button
    class="btn btn-sm btn-info"
    onclick={() => recheckPenumbra()}
  >
    Recheck
  </button>
</p>
