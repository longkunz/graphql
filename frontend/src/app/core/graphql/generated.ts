import { gql } from 'apollo-angular';
import { Injectable } from '@angular/core';
import * as Apollo from 'apollo-angular';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** The `DateTime` scalar type represents a date and time with time zone offset information. */
  DateTime: { input: any; output: any; }
  /** The `UUID` scalar type represents a Universally Unique Identifier (UUID) as defined by RFC 9562. */
  UUID: { input: any; output: any; }
};

export type CreateVehicleInput = {
  deviceImei: Scalars['String']['input'];
  driverName: Scalars['String']['input'];
  plateNo: Scalars['String']['input'];
};

export type UpdateVehicleStatusInput = {
  status: VehicleStatus;
  vehicleId: Scalars['UUID']['input'];
};

export type Vehicle = {
  __typename?: 'Vehicle';
  createdAt: Scalars['DateTime']['output'];
  deviceImei: Scalars['String']['output'];
  driverName: Scalars['String']['output'];
  id: Scalars['UUID']['output'];
  plateNo: Scalars['String']['output'];
  status: VehicleStatus;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type VehicleMutations = {
  __typename?: 'VehicleMutations';
  createVehicle: Vehicle;
  deleteVehicle: Scalars['Boolean']['output'];
  updateVehicleStatus: Vehicle;
};


export type VehicleMutationsCreateVehicleArgs = {
  input: CreateVehicleInput;
};


export type VehicleMutationsDeleteVehicleArgs = {
  id: Scalars['UUID']['input'];
};


export type VehicleMutationsUpdateVehicleStatusArgs = {
  input: UpdateVehicleStatusInput;
};

export type VehicleQueries = {
  __typename?: 'VehicleQueries';
  vehicleById?: Maybe<Vehicle>;
  vehicles: Array<Vehicle>;
};


export type VehicleQueriesVehicleByIdArgs = {
  id: Scalars['UUID']['input'];
};

export enum VehicleStatus {
  Moving = 'Moving',
  Offline = 'Offline',
  Online = 'Online',
  Stopped = 'Stopped'
}

export type VehicleSubscriptions = {
  __typename?: 'VehicleSubscriptions';
  vehicleStatusChanged: Vehicle;
};

export type CreateVehicleMutationVariables = Exact<{
  input: CreateVehicleInput;
}>;


export type CreateVehicleMutation = { __typename?: 'VehicleMutations', createVehicle: { __typename?: 'Vehicle', id: any, plateNo: string, driverName: string, deviceImei: string, status: VehicleStatus, createdAt: any, updatedAt?: any | null } };

export type UpdateVehicleStatusMutationVariables = Exact<{
  input: UpdateVehicleStatusInput;
}>;


export type UpdateVehicleStatusMutation = { __typename?: 'VehicleMutations', updateVehicleStatus: { __typename?: 'Vehicle', id: any, plateNo: string, status: VehicleStatus, updatedAt?: any | null } };

export type DeleteVehicleMutationVariables = Exact<{
  id: Scalars['UUID']['input'];
}>;


export type DeleteVehicleMutation = { __typename?: 'VehicleMutations', deleteVehicle: boolean };

export type GetVehiclesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetVehiclesQuery = { __typename?: 'VehicleQueries', vehicles: Array<{ __typename?: 'Vehicle', id: any, plateNo: string, driverName: string, deviceImei: string, status: VehicleStatus, createdAt: any, updatedAt?: any | null }> };

export type GetVehicleQueryVariables = Exact<{
  id: Scalars['UUID']['input'];
}>;


export type GetVehicleQuery = { __typename?: 'VehicleQueries', vehicleById?: { __typename?: 'Vehicle', id: any, plateNo: string, driverName: string, deviceImei: string, status: VehicleStatus, createdAt: any, updatedAt?: any | null } | null };

export type OnVehicleStatusChangedSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type OnVehicleStatusChangedSubscription = { __typename?: 'VehicleSubscriptions', vehicleStatusChanged: { __typename?: 'Vehicle', id: any, plateNo: string, status: VehicleStatus, updatedAt?: any | null } };

export const CreateVehicleDocument = gql`
    mutation CreateVehicle($input: CreateVehicleInput!) {
  createVehicle(input: $input) {
    id
    plateNo
    driverName
    deviceImei
    status
    createdAt
    updatedAt
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class CreateVehicleGQL extends Apollo.Mutation<CreateVehicleMutation, CreateVehicleMutationVariables> {
    document = CreateVehicleDocument;
    
    constructor(apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateVehicleStatusDocument = gql`
    mutation UpdateVehicleStatus($input: UpdateVehicleStatusInput!) {
  updateVehicleStatus(input: $input) {
    id
    plateNo
    status
    updatedAt
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateVehicleStatusGQL extends Apollo.Mutation<UpdateVehicleStatusMutation, UpdateVehicleStatusMutationVariables> {
    document = UpdateVehicleStatusDocument;
    
    constructor(apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const DeleteVehicleDocument = gql`
    mutation DeleteVehicle($id: UUID!) {
  deleteVehicle(id: $id)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class DeleteVehicleGQL extends Apollo.Mutation<DeleteVehicleMutation, DeleteVehicleMutationVariables> {
    document = DeleteVehicleDocument;
    
    constructor(apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetVehiclesDocument = gql`
    query GetVehicles {
  vehicles {
    id
    plateNo
    driverName
    deviceImei
    status
    createdAt
    updatedAt
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetVehiclesGQL extends Apollo.Query<GetVehiclesQuery, GetVehiclesQueryVariables> {
    document = GetVehiclesDocument;
    
    constructor(apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetVehicleDocument = gql`
    query GetVehicle($id: UUID!) {
  vehicleById(id: $id) {
    id
    plateNo
    driverName
    deviceImei
    status
    createdAt
    updatedAt
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetVehicleGQL extends Apollo.Query<GetVehicleQuery, GetVehicleQueryVariables> {
    document = GetVehicleDocument;
    
    constructor(apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const OnVehicleStatusChangedDocument = gql`
    subscription OnVehicleStatusChanged {
  vehicleStatusChanged {
    id
    plateNo
    status
    updatedAt
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class OnVehicleStatusChangedGQL extends Apollo.Subscription<OnVehicleStatusChangedSubscription, OnVehicleStatusChangedSubscriptionVariables> {
    document = OnVehicleStatusChangedDocument;
    
    constructor(apollo: Apollo.Apollo) {
      super(apollo);
    }
  }