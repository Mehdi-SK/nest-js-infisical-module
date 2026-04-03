// These types are based on the ones defined in @nestjs/config
// but to avoid a hard dependency on that package we redefine them here.
type ConfigObject = Record<string, any>;
declare type ConfigFactoryReturnValue<T extends ConfigObject> = T | Promise<T>;
export declare type ConfigFactory<T extends ConfigObject = ConfigObject> =
  () => ConfigFactoryReturnValue<T>;
export {};

export declare type ConfigLoadType = Array<ConfigFactory> 