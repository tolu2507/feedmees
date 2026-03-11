import {create} from 'zustand';
import homeService from '../services/application/home';
import {AxiosInstance} from 'axios';

export interface Message {
  role: string;
  content: string;
}
const messages: Message[] = [];
const message: Message = {role: '', content: ''};
const loading: boolean = false;

export const useAi = create(set => ({
  messages,
  message,
  loading,
  updateMessage: (mes: Message) => set({message: mes}),
  updateMessages: (mes: Message[]) => set({messages: mes}),
  chatWithAi: async (client: AxiosInstance, mex: Message[]) => {
    set({loading: true});
    const res: string = await homeService.chatAI(client, mex);
    console.log({res});
    set({loading: false});
    return res;
  },
}));
