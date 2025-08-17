import { Item } from '../components/item-form';
import { Actions, ADD_ITEM, REMOVE_ITEM, UPVOTE_ITEM, DOWNVOTE_ITEM } from './actions';

export function itemReducer(state: Item[] = [], action: Actions): Item[] {
  switch(action.type){
    case ADD_ITEM: return [...state, action.payload];
    case REMOVE_ITEM: return state.filter(i => i.nombre !== action.payload);
    case UPVOTE_ITEM: return state.map(i => i.nombre===action.payload ? {...i,votosPos:i.votosPos+1}:i);
    case DOWNVOTE_ITEM: return state.map(i => i.nombre===action.payload ? {...i,votosNeg:i.votosNeg+1}:i);
    default: return state;
  }
}
