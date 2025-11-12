interface UserData {
  id: string;
  email: string;
}

interface ThumbnailMetadata {
  prompt: string;
  style: string | null;
  expression: string;
  overlayText: string;
  textStyle: string;
  characterAction: string;
  background: string;
}

export async function ensureTableExists(): Promise<void> {
  console.log("Using localStorage for data persistence");
  return Promise.resolve();
}

export async function insertUser(user: UserData): Promise<void> {
  try {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find((u: UserData) => u.id === user.id);
    
    if (!existingUser) {
      users.push({
        ...user,
        created_at: new Date().toISOString()
      });
      localStorage.setItem('users', JSON.stringify(users));
    }
  } catch (error) {
    console.error("Failed to insert user:", error);
  }
  return Promise.resolve();
}

export async function saveThumbnailMetadata(metadata: ThumbnailMetadata): Promise<number> {
  try {
    const thumbnails = JSON.parse(localStorage.getItem('thumbnails') || '[]');
    const id = Date.now();
    
    thumbnails.push({
      id,
      ...metadata,
      created_at: new Date().toISOString()
    });
    
    localStorage.setItem('thumbnails', JSON.stringify(thumbnails));
    console.log(`Thumbnail metadata saved with ID: ${id}`);
    
    return id;
  } catch (error) {
    console.error("Failed to save thumbnail metadata:", error);
    throw new Error("Failed to save thumbnail metadata.");
  }
}
