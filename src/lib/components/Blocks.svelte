<script>
	// Written words about a run (src/lib/data/runs.js): a string is a paragraph, { list } a list, { table } a table.
	let { blocks = [] } = $props();
</script>

{#each blocks as block}
	{#if typeof block === 'string'}
		<p>{block}</p>
	{:else if block.list}
		<ul class="facts">
			{#each block.list as item}<li>{item}</li>{/each}
		</ul>
	{:else if block.table}
		<div class="scroll">
			<table class="simtable words">
				<thead>
					<tr>{#each block.table.head as h}<th scope="col">{h}</th>{/each}</tr>
				</thead>
				<tbody>
					{#each block.table.rows as row}
						<tr>{#each row as cell, i}{#if i === 0}<th scope="row">{cell}</th>{:else}<td>{cell}</td>{/if}{/each}</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
{/each}
