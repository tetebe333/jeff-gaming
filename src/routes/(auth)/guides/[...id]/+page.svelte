<script>
  import { page } from '$app/state'; 
  const id = page.params.id; 
  import data from '$lib/data.json'; 
//  const getPosts = async () => {
//         const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
//         const data = await res.json()

//         return data
//     }

</script>
 
 {#await data}
    <p>Loading...</p>
{:then data}
    <div class="guide">
        <h2>{data[id -1].title}</h2>
        <p>{data[id -1].body}</p>
    </div>
{/await}
<style>
    .guide{
        margin-top: 40px;
        padding: 10px;
        border: 1px dotted rgba(255, 255, 255, 0.2);
    }
</style>