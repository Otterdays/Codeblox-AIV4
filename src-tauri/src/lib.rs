use serde::{Serialize, Deserialize};
use std::fs;
use std::path::PathBuf;

#[derive(Serialize, Deserialize, Debug)]
pub struct FileNode {
    pub name: String,
    pub path: String,
    pub is_dir: bool,
    pub children: Option<Vec<FileNode>>,
}

#[tauri::command]
fn read_directory(path: String) -> Result<FileNode, String> {
    fn populate_tree(dir_path: PathBuf) -> Result<FileNode, String> {
        let name = dir_path
            .file_name()
            .unwrap_or_default()
            .to_string_lossy()
            .to_string();
        
        let path_str = dir_path.to_string_lossy().to_string();
        let is_dir = dir_path.is_dir();

        let mut node = FileNode {
            name,
            path: path_str,
            is_dir,
            children: None,
        };

        if is_dir {
            let mut children = Vec::new();
            if let Ok(entries) = fs::read_dir(&dir_path) {
                for entry in entries.flatten() {
                    let child_path = entry.path();
                    let child_name = child_path.file_name().unwrap_or_default().to_string_lossy();
                    
                    // Ignore heavy bloat directories
                    if child_name == ".git" || child_name == "node_modules" || child_name == ".next" {
                        continue;
                    }

                    if let Ok(child_node) = populate_tree(child_path) {
                        children.push(child_node);
                    }
                }
                
                // Sort categories: Folders first, then alphabetically
                children.sort_by(|a, b| {
                    b.is_dir.cmp(&a.is_dir).then(a.name.to_lowercase().cmp(&b.name.to_lowercase()))
                });
            }
            node.children = Some(children);
        }
        Ok(node)
    }

    let p = PathBuf::from(path);
    if p.exists() {
        populate_tree(p)
    } else {
        Err("Directory does not exist".into())
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![read_directory])
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
