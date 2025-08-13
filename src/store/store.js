import { browser } from "$app/environment";
import { writable } from "svelte/store";

export const loginUser = writable('')

if(browser){
    const storedUser = localStorage.getItem('user')
    if(storedUser){
        loginUser.set(storedUser)
        }
}