import { NativeModule, requireNativeModule } from 'expo';

declare class WidgetemDataModule extends NativeModule<{}> {}

export default requireNativeModule<WidgetemDataModule>('WidgetemData');
