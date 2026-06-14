import { supabaseClient } from '../../supabase-client';

const storageApi = {
  async deleteFile({ bucket, paths }: { bucket: string; paths: string[] }) {
    const { error } = await supabaseClient.storage.from(bucket).remove(paths);
    if (error) throw error;
  },

  getPublicUrl({ bucket, path }: { bucket: string; path: string }) {
    const { data } = supabaseClient.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  },

  async getFileList({ bucket, path }: { bucket: string; path: string }) {
    const { data, error } = await supabaseClient.storage
      .from(bucket)
      .list(path);

    if (error) throw error;
    return data;
  },

  async uploadFile({
    bucket,
    path,
    file,
    contentType,
  }: {
    bucket: string;
    path: string;
    file: ArrayBuffer;
    contentType?: string;
  }) {
    const { error } = await supabaseClient.storage
      .from(bucket)
      .upload(path, file, { upsert: true, contentType });
    if (error) throw error;
  },
};

export { storageApi };
