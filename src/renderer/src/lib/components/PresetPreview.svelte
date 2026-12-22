<script lang="ts">
  import KindDetails from './KindDetails.svelte';
  import { getPresetFeatures } from '#lib/util/preset-features.js';
  import type { FullParsedPreset } from '#types/preset.d.ts';

  const { data }: { data: FullParsedPreset } = $props();
  const preset = $derived(data.preset);

  const presetFeatures = $derived.by(() => getPresetFeatures(data.preset));
</script>

<div class="preset-preview">
  <h2 class="preset-name">{preset.name}</h2>

  <p>Targeting <strong>{preset.target}</strong></p>

  <div class="preview-features">
    {#if presetFeatures.hasBody}
      <span class="badge badge-xs bg-green-700">Body</span>
      {#each presetFeatures.bodies as body}
        <span class="badge badge-xs bg-cyan-700">{body}</span>{' '}
      {/each}
    {/if}
    {#if presetFeatures.hasFace}
      <span class="badge badge-xs bg-yellow-700">Face</span>
    {/if}
    {#if presetFeatures.hasAsymface}
      <span class="badge badge-xs bg-indigo-700">Asymface</span>
    {/if}
  </div>

  {#if preset.body}
    <div class="previews previews-body">
      <h3 class="kind-name">Body</h3>

      {#each preset.body as bodyDef}
        <div class="body-def">
          <p>Layout: <strong>{bodyDef.layout}</strong></p>

          <KindDetails
            kind="body"
            kindGroup={bodyDef}
          />
        </div>
      {/each}
    </div>
  {/if}

  {#if preset.face}
    {@const faceDef = preset.face}
    <div class="previews previews-face">
      <h3 class="kind-name">Face</h3>

      <div class="face-def">
        {#if faceDef.targets && faceDef.targets.length > 0}
          <p>Targets: <strong>{faceDef.targets.join(', ')}</strong></p>
        {/if}

        <KindDetails
          kind="face"
          kindGroup={faceDef}
        />
      </div>
    </div>
  {/if}

  {#if preset.asymface}
    {@const asymfaceDef = preset.asymface}
    <div class="previews previews-face">
      <h3 class="kind-name">Asymface</h3>

      <div class="face-def">
        {#if asymfaceDef.targets && asymfaceDef.targets.length > 0}
          <p>Targets: <strong>{asymfaceDef.targets.join(', ')}</strong></p>
        {/if}

        <KindDetails
          kind="asymface"
          kindGroup={asymfaceDef}
        />
      </div>
    </div>
  {/if}

  <pre class="text-xs">{JSON.stringify(data, null, 2)}</pre>
</div>

<style lang="postcss">
@reference "tailwindcss";

.preset-name {
  @apply text-3xl font-bold;
}

.kind-name {
  @apply text-2xl font-bold;
}

.preview-features {
  @apply px-2 my-2;
}
</style>
