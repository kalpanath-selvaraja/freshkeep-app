import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import { DEFAULT_SETTINGS, ReminderSettings } from "@/types/settings";


const profileReference = (uid:string) => doc(db , "users", uid)

export const getSettings = async(uid:string) : Promise<ReminderSettings> => {
    
    const profileDoc = await getDoc(profileReference(uid))

    if(!profileDoc.exists()){
        return DEFAULT_SETTINGS
    }


    const data = profileDoc.data()

    return{
        reminderTime : data.reminderTime ?? DEFAULT_SETTINGS.reminderTime,
        remindDaysBefore: data.remindDaysBefore ?? DEFAULT_SETTINGS.remindDaysBefore
    }
}


export const saveSettings = (uid: string , settings: ReminderSettings)  => {
    return(setDoc(profileReference(uid) , settings , {merge: true}))
}

