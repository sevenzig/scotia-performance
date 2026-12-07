<script lang="ts">
  // Renders JSON-LD in <svelte:head>. Svelte does not evaluate {expressions}
  // inside <script> tags, so the tag is emitted via {@html}. "<" is escaped
  // so data can never close the script element.
  type JsonLdData = Record<string, unknown>;

  const { data } = $props<{ data: JsonLdData | JsonLdData[] }>();

  const blocks = $derived(Array.isArray(data) ? data : [data]);

  function serialize(block: JsonLdData): string {
    return JSON.stringify(block).replace(/</g, '\\u003c');
  }
</script>

<svelte:head>
  {#each blocks as block, i (i)}
    {@html `<script type="application/ld+json">${serialize(block)}</script>`}
  {/each}
</svelte:head>
