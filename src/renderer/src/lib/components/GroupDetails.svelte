<script lang="ts">
  import { capitalize } from "#lib/util/string.js";
  import type { Layer, TextureKindDef } from "#types/preset.js";

  type GroupDetailsProps = {
    kind: string,
    type: string,
    groupName: string,
    kindData: TextureKindDef,
  };

  const {
    kind,
    type,
    groupName,
    kindData,
  }: GroupDetailsProps = $props();

  const title = $derived(capitalize(groupName.replace('_', ' ')));
  const layers = $derived.by(() => {
    // if (kindData[groupName]) {
    if (Object.hasOwn(kindData, groupName)) {
      return (kindData[groupName] as Layer[]).map(l => {
        if (typeof l === 'string') return { file: l }
        return l;
      });
    }

    return [];
  });
</script>

<div class="group-details">
  {#if layers.length > 0}
    <h4 class="group-title">
      <strong>{title}</strong>
    </h4>

    <table class="w-full border-2 border-black">
      <thead>
        <tr class="bg-amber-800 font-bold text-center">
          <td class="w-1/4 p-1">File</td>
          <td class="w-1/4 p-1">File opts</td>
          <td class="w-1/4 p-1">Layer opts</td>
          <td class="w-1/4 p-1"></td>
        </tr>
      </thead>

      <tbody>
        {#each layers as layer}
          <tr>
            <td class="px-4">
              <code class="text-sm">{layer.file}</code>
            </td>

            <td class="px-4">
              {#if layer.fileOpts}
                <code class="text-sm">{layer.fileOpts}</code>
              {/if}
            </td>

            <td class="px-4">
              {#if layer.layerOpts}
                <code class="text-sm">{layer.layerOpts}</code>
              {/if}
            </td>

            <td class="px-4">
              <img
                class="texture-preview block mx-auto"
                src="asset:{kind}/{type}/{layer.file}"
                alt={layer.file}
                title={layer.file}
              >
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
</div>

<style lang="postcss">
@reference "tailwindcss";

img.texture-preview {
  @apply max-w-32 max-h-32;
  @apply outline-2 outline-transparent;
  @apply hover:outline-pink-300;
}
</style>
