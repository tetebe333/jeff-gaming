
import { redirect } from '@sveltejs/kit';

export async function load({ params }) {
  const itemId = params.id;

 
  if (!/^\d+$/.test(itemId) || itemId > 6) {
   
    throw redirect(307, '/guides');
  }

  return {
    item: {
      id: itemId,
      name: `Item ${itemId}`
    }
  };
}