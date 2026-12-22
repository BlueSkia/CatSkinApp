<script lang="ts">
  import GroupDetails from "./GroupDetails.svelte";
  import type { CommonKindDef } from "#types/preset.d.ts";

  const { kind, kindGroup }: {
    kind: 'body' | 'face' | 'asymface',
    kindGroup: CommonKindDef,
  } = $props();

  const hasDiffuse = $derived(Boolean(kindGroup.diffuse));
  const hasNormal = $derived(Boolean(kindGroup.normal));
  const hasMask = $derived(Boolean(kindGroup.mask));
</script>

<div class="previews">
  {#if hasDiffuse}
    <div class="group group-diffuse">
      <h4>Diffuses</h4>

      <div>
        <p><strong>Base</strong></p>

        <div class="flex justify-between w-1/2 mx-auto">
          <div>
            <code>{kindGroup.diffuse.base}</code>
          </div>

          <img
            class="texture-preview block"
            src="asset:{kind}/diffuse/{kindGroup.diffuse.base}"
            alt="Base"
            title={kindGroup.diffuse.base}
          >
        </div>
      </div>

      <GroupDetails
        {kind}
        type="diffuse"
        groupName="base_addons"
        kindData={kindGroup.diffuse}
      />

      <GroupDetails
        {kind}
        type="diffuse"
        groupName="base_features"
        kindData={kindGroup.diffuse}
      />

      <GroupDetails
        {kind}
        type="diffuse"
        groupName="decorations"
        kindData={kindGroup.diffuse}
      />

      <GroupDetails
        {kind}
        type="diffuse"
        groupName="overlays"
        kindData={kindGroup.diffuse}
      />

      <GroupDetails
        {kind}
        type="diffuse"
        groupName="post_overlays"
        kindData={kindGroup.diffuse}
      />
    </div>
  {/if}

  {#if hasNormal}
    <div class="group group-normal">
      <h4>Normals</h4>

      <div>
        <p><strong>Base</strong></p>

        <div class="flex justify-between w-1/2 mx-auto">
          <div>
            <code>{kindGroup.normal.base}</code>
          </div>

          <img
            class="texture-preview block"
            src="asset:{kind}/normal/{kindGroup.normal.base}"
            alt="Base"
            title={kindGroup.normal.base}
          >
        </div>
      </div>

      <GroupDetails
        {kind}
        type="normal"
        groupName="base_addons"
        kindData={kindGroup.normal}
      />

      <GroupDetails
        {kind}
        type="normal"
        groupName="base_features"
        kindData={kindGroup.normal}
      />

      <GroupDetails
        {kind}
        type="normal"
        groupName="decorations"
        kindData={kindGroup.normal}
      />

      <GroupDetails
        {kind}
        type="normal"
        groupName="overlays"
        kindData={kindGroup.normal}
      />

      <GroupDetails
        {kind}
        type="normal"
        groupName="post_overlays"
        kindData={kindGroup.normal}
      />
    </div>
  {/if}

  {#if hasMask}
    <div class="group group-mask">
      <h4>Masks</h4>

      <div>
        <p><strong>Base</strong></p>

        <div class="flex justify-between w-1/2 mx-auto">
          <div>
            <code>{kindGroup.mask.base}</code>
          </div>

          <img
            class="texture-preview block"
            src="asset:{kind}/mask/{kindGroup.mask.base}"
            alt="Base"
            title={kindGroup.mask.base}
          >
        </div>
      </div>

      <GroupDetails
        {kind}
        type="mask"
        groupName="base_addons"
        kindData={kindGroup.mask}
      />

      <GroupDetails
        {kind}
        type="mask"
        groupName="base_features"
        kindData={kindGroup.mask}
      />

      <GroupDetails
        {kind}
        type="mask"
        groupName="decorations"
        kindData={kindGroup.mask}
      />

      <GroupDetails
        {kind}
        type="mask"
        groupName="overlays"
        kindData={kindGroup.mask}
      />

      <GroupDetails
        {kind}
        type="mask"
        groupName="post_overlays"
        kindData={kindGroup.mask}
      />
    </div>
  {/if}
</div>

<style lang="postcss">
@reference "tailwindcss";

h4 {
  @apply text-xl font-bold;
}

img.texture-preview {
  @apply max-h-32 max-w-32;
}
</style>
