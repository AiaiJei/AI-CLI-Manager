use tauri::{Manager, PhysicalSize, Size, WebviewWindow};

const WINDOW_WIDTH_RATIO: f64 = 0.82;
const WINDOW_HEIGHT_RATIO: f64 = 0.82;
const WINDOW_MIN_WIDTH: u32 = 960;
const WINDOW_MIN_HEIGHT: u32 = 640;
const WINDOW_MAX_WIDTH: u32 = 1600;
const WINDOW_MAX_HEIGHT: u32 = 1000;
const WORK_AREA_MARGIN: u32 = 32;

fn adaptive_dimension(available: u32, ratio: f64, preferred_minimum: u32, maximum: u32) -> u32 {
    let usable = available.saturating_sub(WORK_AREA_MARGIN * 2);
    let minimum = preferred_minimum.min(usable);
    let maximum = maximum.min(usable).max(minimum);
    ((available as f64 * ratio).round() as u32).clamp(minimum, maximum)
}

fn apply_adaptive_window_size(window: &WebviewWindow) -> tauri::Result<()> {
    let Some(monitor) = window.current_monitor()?.or(window.primary_monitor()?) else {
        return Ok(());
    };

    let work_area = monitor.work_area();
    let width = adaptive_dimension(
        work_area.size.width,
        WINDOW_WIDTH_RATIO,
        WINDOW_MIN_WIDTH,
        WINDOW_MAX_WIDTH,
    );
    let height = adaptive_dimension(
        work_area.size.height,
        WINDOW_HEIGHT_RATIO,
        WINDOW_MIN_HEIGHT,
        WINDOW_MAX_HEIGHT,
    );

    window.set_size(Size::Physical(PhysicalSize::new(width, height)))?;
    window.center()?;
    Ok(())
}

pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            if let Some(window) = app.get_webview_window("main") {
                if let Err(error) = apply_adaptive_window_size(&window) {
                    eprintln!("failed to adapt main window size: {error}");
                }
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("failed to start AI CLI Manager Desktop");
}
