
    export type RemoteKeys = 'remote/ConnectorsList';
    type PackageType<T> = T extends 'remote/ConnectorsList' ? typeof import('remote/ConnectorsList') :any;