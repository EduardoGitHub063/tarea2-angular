import { Item } from '../components/item-form';

export const ADD_ITEM = 'ADD_ITEM';
export const REMOVE_ITEM = 'REMOVE_ITEM';
export const UPVOTE_ITEM = 'UPVOTE_ITEM';
export const DOWNVOTE_ITEM = 'DOWNVOTE_ITEM';

export class AddItem { readonly type = ADD_ITEM; constructor(public payload: Item) {} }
export class RemoveItem { readonly type = REMOVE_ITEM; constructor(public payload: string) {} }
export class UpvoteItem { readonly type = UPVOTE_ITEM; constructor(public payload: string) {} }
export class DownvoteItem { readonly type = DOWNVOTE_ITEM; constructor(public payload: string) {} }

export type Actions = AddItem | RemoveItem | UpvoteItem | DownvoteItem;
