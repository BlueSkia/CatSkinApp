<script lang="ts">
  const { ipcRenderer } = window.electron;

  let magickHealth = ipcRenderer.invoke('health:magick');
  let texconvHealth = ipcRenderer.invoke('health:texconv');

  function recheckMagick() {
    magickHealth = ipcRenderer.invoke('health:magick');
  }

  function recheckTexconv() {
    texconvHealth = ipcRenderer.invoke('health:texconv');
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
    class="text-xs p-1 bg-neutral-500"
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
    class="text-xs p-1 bg-neutral-500"
    onclick={() => recheckTexconv()}
  >
    Recheck
  </button>
</p>
