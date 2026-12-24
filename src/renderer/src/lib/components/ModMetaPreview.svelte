<script lang="ts">
  const { data }: { data: any } = $props();

  let dialog: HTMLDialogElement | undefined;
</script>

<button class="btn btn-xs btn-secondary" onclick={() => dialog?.showModal()}>
  Preview <code>meta.json</code>
</button>

<dialog class="modal text-left" bind:this={dialog}>
  <div class="modal-box">
    <h3>
      <code>meta.json</code> preview
    </h3>

    <div class="modal-contents mt-4">
      <pre>{data}</pre>
    </div>

    <div class="actions">
      <button class="btn btn-primary" onclick={() => dialog?.close()}>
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

.modal-contents {
  pre {
    @apply text-sm p-2;
    @apply rounded-md border-black border-2;
    @apply bg-black;
  }
}

.actions {
  @apply flex justify-end;

  button {
    @apply ml-4;
  }
}
</style>
