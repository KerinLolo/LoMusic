import { useEffect, useState } from "react";
import { SearchModel } from "./search";

export class MusicRouter {
  private static __dict__: Map<string, any> = new Map();
  public static isChanged: boolean = false;
  // public static async setVedioUrl(
  //   hookfunc: React.Dispatch<React.SetStateAction<string>>,
  // ): Promise<void> {
  //   const url = await SearchModel.getVedioUrl();
  //   let hook = MusicRouter.gethook("videoUrl");
  //   hook(url);
  //   console.log("videoUrl hook", hook.name);
  //   hookfunc(url);
  // }
  public static async setVedioUrl(){
    const url = await SearchModel.getVedioUrl();
    MusicRouter.setMap(suscribeType.vediourl, url);
  }
  public static async setUrl(){
    const url = await SearchModel.getAudioUrl();
    MusicRouter.setMap(suscribeType.audiourl, url);
  }
  private static hooks: Map<
    string,
    React.Dispatch<React.SetStateAction<string>>
  > = new Map();
  public static register(
    key: string,
    func: React.Dispatch<React.SetStateAction<string>>,
  ): void {
    MusicRouter.hooks.set(key, func);
    console.log("register", key);
  }
  public static gethook(
    key: string,
  ): React.Dispatch<React.SetStateAction<string>> {
    return MusicRouter.hooks.get(key)!;
  }
  public static async changeMusicRight() {
    MusicRouter.isChanged = true;
    SearchModel.changeAudioUrl(true);
  }
  public static async changeMusicLeft() {
    MusicRouter.isChanged = true;
    SearchModel.changeAudioUrl(false);
  }
  public static getIsChanged() {
    return MusicRouter.isChanged;
  }
  public static getLyrics() {
    return SearchModel.getLyrics();
  }
  public static getMusicName() {
    return SearchModel.getTitle();
  }
  public static setMap(key: string, value: any): void {
    MusicRouter.__dict__.set(key, value);
    MusicRouter.notice(key);
  }
  public static getMap(key: string): any {
    return MusicRouter.__dict__.get(key);
  }
  public static getAllMap(): Map<string, any> {
    return MusicRouter.__dict__;
  }
  private static listeners: Map<string, Set<() => void>> = new Map();
  public static subscribe(key: string, listener: () => void): () => void {
    let callbacks = MusicRouter.listeners.get(key);
    if (!callbacks) {
      callbacks = new Set();
      MusicRouter.listeners.set(key, callbacks);
    }
    callbacks.add(listener);
    return () => {
      callbacks.delete(listener);
      if (callbacks.size === 0) {
        MusicRouter.listeners.delete(key);
      }
    };
  }
  private static notice(key: string): void {
    const callbacks = MusicRouter.listeners.get(key);
    if (!callbacks) return;
    for (const callback of [...callbacks]) {
      callback();
    }
  }
}
export function useAudioUrl(): string {
  const [audioUrl, setAudioUrl] = useState<string>(
    () => MusicRouter.getMap("audioUrl") ?? "https://a.animethemes.moe/UchiageHanabi-ED1.ogg",
  );

  useEffect(() => {
    const syncAudioUrl = () => {
      setAudioUrl(MusicRouter.getMap("audioUrl") ?? "https://a.animethemes.moe/UchiageHanabi-ED1.ogg");
    };
    const unsubscribe = MusicRouter.subscribe("audioUrl", syncAudioUrl);
    syncAudioUrl(); 
    return unsubscribe;
  }, []);

  return audioUrl;
}
export function useVideoUrl(): string {
  const [videoUrl, setVideoUrl] = useState<string>(
    () => MusicRouter.getMap("videoUrl") ?? "https://v.animethemes.moe/UchiageHanabi-ED1.webm",
  );

  useEffect(() => {
    const syncVideoUrl = () => {
      setVideoUrl(MusicRouter.getMap("videoUrl") ?? "https://v.animethemes.moe/UchiageHanabi-ED1.webm");
    };
    const unsubscribe = MusicRouter.subscribe("videoUrl", syncVideoUrl);
    syncVideoUrl(); 
    return unsubscribe;
  }, []);

  return videoUrl;
}
export const suscribeType={
    audiourl:"audioUrl",
    vediourl:"videoUrl"
};