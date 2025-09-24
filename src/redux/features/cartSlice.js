import { createSlice } from "@reduxjs/toolkit";
const initialState={
    carts:[]
}
const cartSlice=createSlice({
    name:"cartslice",
    initialState,
    reducers:{
        addToCart:(state,action)=>{
         console.log("action",action)
        const itemIndex=state.carts.findIndex((item)=>item.id===action.payload.id)
        console.log(itemIndex)
        if(itemIndex>=0){
            state.carts[itemIndex].qty+=1
        }
        else{
            const temp={...action.payload,qty:1}
            state.carts=[...state.carts,temp]
        }
        //  state.carts=[...state.carts,action.payload]
        },
        removeToCart:(state,action)=>{
            const data=state.carts.filter((item)=>item.id!=action.payload)
            state.carts=data
        },

       removeSingleItem:(state,action)=>{
            const IteamIndex_dec = state.carts.findIndex((iteam) => iteam.id === action.payload.id);

            if(state.carts[IteamIndex_dec].qty >=1){
                state.carts[IteamIndex_dec].qty -= 1
            }

        },
        cleardata:(state)=>{
            state.carts=[]
        }
    }
})
export const {addToCart,removeToCart,removeSingleItem,cleardata}=cartSlice.actions;
export default cartSlice.reducer;