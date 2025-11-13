<script>
   
   // export let data;
   // const { posts } =  data;
  import data from '$lib/data.json'; 
</script>
   <div class="guides">
      {#await data}
         <p>Loading...</p>
      {:then data}
         {#each data as { id, title,}}
           <ul>
              <li><span>{id}:</span><a data-sveltekit-preload-data="hover" href={`/guides/${id}`}>{title}</a></li>
           </ul>
        {/each} 
      {/await}
   </div>

<style>
   span{
      margin-right: 10px;
   }
 .guides{
    margin-top: 20px;
 }  
 ul{
    list-style-type: none;
    padding: 0;
    margin-left: 20px;
 }
 a{
    display: inline-block;
    margin-top: 10px;
    padding: 10px;
    border: 1px dotted rgba(255, 255, 255, 0.2);
 }
</style>