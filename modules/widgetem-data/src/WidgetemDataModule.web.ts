import { registerWebModule, NativeModule } from 'expo';

// WidgetemDataModule is not available on the web platform.
class WidgetemDataModule extends NativeModule<{}> {}

export default registerWebModule(WidgetemDataModule, 'WidgetemDataModule');
