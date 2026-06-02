interface StarlightThemeProvider {
	updatePickers(theme?: string): void;
}
interface StarlightVersionProvider {
	updatePickers(version?: string): void;
}

export declare global {
	var StarlightThemeProvider: StarlightThemeProvider;
	var StarlightVersionProvider: StarlightVersionProvider;

	interface Window {
		StarlightThemeProvider: StarlightThemeProvider;
		StarlightVersionProvider: StarlightVersionProvider;
	}
}
