/* eslint-disable prettier/prettier */
/// <reference path="../manifest.d.ts" />

import type { ExtractBody, ExtractErrorResponse, ExtractQuery, ExtractQueryForGet, ExtractRawResponse, ExtractResponse, Method, PathWithRegistry, PatternsByMethod, RouteWithRegistry } from '@tuyau/core/types'
import type { InferInput, SimpleError } from '@vinejs/vine/types'
import type { routes } from './index.ts'

export type ParamValue = string | number | bigint | boolean

export interface Registry {
  'home': {
    methods: ["GET","HEAD"]
    pattern: '/'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/show_home_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/show_home_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/show_home_controller').default['render']>>>
    }
  }
  'terms': {
    methods: ["GET","HEAD"]
    pattern: '/terms'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
      rawResponse: ExtractRawResponse<unknown>
    }
  }
  'privacy': {
    methods: ["GET","HEAD"]
    pattern: '/privacy'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
      rawResponse: ExtractRawResponse<unknown>
    }
  }
  'shared': {
    methods: ["GET","HEAD"]
    pattern: '/shared/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/shared_collections/shared_collection').getSharedCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/shared_collections/show_shared_collection_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/shared_collections/show_shared_collection_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/shared_collections/show_shared_collection_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.dashboard': {
    methods: ["GET","HEAD"]
    pattern: '/admin'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/show_admin_dashboard_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/show_admin_dashboard_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/show_admin_dashboard_controller').default['render']>>>
    }
  }
  'admin.status': {
    methods: ["GET","HEAD"]
    pattern: '/admin/status'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/show_system_status_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/show_system_status_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/show_system_status_controller').default['render']>>>
    }
  }
  'admin.favicons': {
    methods: ["GET","HEAD"]
    pattern: '/admin/favicons'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/show_favicon_stats_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/show_favicon_stats_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/show_favicon_stats_controller').default['render']>>>
    }
  }
  'admin.favicons.purge-orphans': {
    methods: ["POST"]
    pattern: '/admin/favicons/purge-orphans'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/purge_favicon_orphans_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/purge_favicon_orphans_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/purge_favicon_orphans_controller').default['execute']>>>
    }
  }
  'admin.favicons.flush': {
    methods: ["POST"]
    pattern: '/admin/favicons/flush'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/flush_favicon_cache_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/flush_favicon_cache_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/flush_favicon_cache_controller').default['execute']>>>
    }
  }
  'admin.favicons.reresolve-failures': {
    methods: ["POST"]
    pattern: '/admin/favicons/reresolve-failures'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/reresolve_favicon_failures_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/reresolve_favicon_failures_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/reresolve_favicon_failures_controller').default['execute']>>>
    }
  }
  'admin.favicons.reresolve-all': {
    methods: ["POST"]
    pattern: '/admin/favicons/reresolve-all'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/reresolve_all_favicons_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/reresolve_all_favicons_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/reresolve_all_favicons_controller').default['execute']>>>
    }
  }
  'admin.auth-events': {
    methods: ["GET","HEAD"]
    pattern: '/admin/auth-events'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/journal_page_validator').journalPageValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/show_auth_journal_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/show_auth_journal_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/show_auth_journal_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.activity-events': {
    methods: ["GET","HEAD"]
    pattern: '/admin/activity-events'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/journal_page_validator').journalPageValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/show_activity_journal_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/show_activity_journal_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/show_activity_journal_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.users.bulk-delete': {
    methods: ["POST"]
    pattern: '/admin/users/bulk-delete'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/bulk_delete_users_validator').bulkDeleteUsersValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/bulk_delete_users_validator').bulkDeleteUsersValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/bulk_delete_users_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/bulk_delete_users_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/bulk_delete_users_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.users.send-password-reset': {
    methods: ["POST"]
    pattern: '/admin/users/:id/password-reset'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/send_account_password_reset_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/send_account_password_reset_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/send_account_password_reset_controller').default['execute']>>>
    }
  }
  'admin.users.revoke-access': {
    methods: ["POST"]
    pattern: '/admin/users/:id/revoke-access'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/revoke_account_access_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/revoke_account_access_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/revoke_account_access_controller').default['execute']>>>
    }
  }
  'admin.users.verify-email': {
    methods: ["POST"]
    pattern: '/admin/users/:id/verify-email'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/verify_account_email_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/verify_account_email_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/verify_account_email_controller').default['execute']>>>
    }
  }
  'admin.users.set-role': {
    methods: ["PATCH"]
    pattern: '/admin/users/:id/role'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/account_role_validator').accountRoleValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/account_role_validator').accountRoleValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/set_account_role_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/set_account_role_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/set_account_role_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.users.restore': {
    methods: ["POST"]
    pattern: '/admin/users/:id/restore'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/restore_account_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/restore_account_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/admin/restore_account_controller').default['execute']>>>
    }
  }
  'collection.create': {
    methods: ["POST"]
    pattern: '/collections'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/create_collection_validator').createCollectionValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/create_collection_validator').createCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/create_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/create_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/create_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'collection.favorites': {
    methods: ["GET","HEAD"]
    pattern: '/collections/favorites'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/favorites/show_favorites_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/favorites/show_favorites_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/favorites/show_favorites_controller').default['render']>>>
    }
  }
  'collection.inbox': {
    methods: ["GET","HEAD"]
    pattern: '/collections/inbox'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/show_inbox_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/show_inbox_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/show_inbox_controller').default['render']>>>
    }
  }
  'collection.reorder-owned': {
    methods: ["PUT"]
    pattern: '/collections/owned/reorder'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/reorder_collections_validator').reorderCollectionsValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/reorder_collections_validator').reorderCollectionsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/reorder_owned_collections_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/reorder_owned_collections_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/reorder_owned_collections_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'collection.reorder-followed': {
    methods: ["PUT"]
    pattern: '/collections/followed/reorder'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/reorder_followed_collections_validator').reorderFollowedCollectionsValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/reorder_followed_collections_validator').reorderFollowedCollectionsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/reorder_followed_collections_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/reorder_followed_collections_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/reorder_followed_collections_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'collection.reorder-links': {
    methods: ["PUT"]
    pattern: '/collections/:id/links/reorder'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/reorder_collection_links_validator').reorderCollectionLinksValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/reorder_collection_links_validator').reorderCollectionLinksValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/reorder_collection_links_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/reorder_collection_links_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/reorder_collection_links_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'collection.move-section': {
    methods: ["PUT"]
    pattern: '/collections/:id/section'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/move_owned_collection_validator').moveOwnedCollectionValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/move_owned_collection_validator').moveOwnedCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/move_owned_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/move_owned_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/move_owned_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'collection.show': {
    methods: ["GET","HEAD"]
    pattern: '/collections/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/collections/collection_id_validator').collectionIdValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/show_collection_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/show_collection_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/show_collection_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'collection.edit': {
    methods: ["PUT"]
    pattern: '/collections/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/update_collection_validator').updateCollectionValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/update_collection_validator').updateCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/update_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/update_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/update_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'collection.delete': {
    methods: ["DELETE"]
    pattern: '/collections/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/delete_collection_validator').deleteCollectionValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/delete_collection_validator').deleteCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/delete_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/delete_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/delete_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'collection.follow': {
    methods: ["POST"]
    pattern: '/collections/:id/follow'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/collection_id_validator').collectionIdValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/collection_id_validator').collectionIdValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/follow_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/follow_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/follow_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'collection.unfollow': {
    methods: ["POST"]
    pattern: '/collections/:id/unfollow'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/collection_id_validator').collectionIdValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/collection_id_validator').collectionIdValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/collections/unfollow_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/collections/unfollow_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/collections/unfollow_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'extension.authorize': {
    methods: ["GET","HEAD"]
    pattern: '/extension/authorize'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/extension/authorize_extension_validator').authorizeExtensionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/extension/authorize_extension_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/extension/authorize_extension_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/extension/authorize_extension_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'extension.authorize.submit': {
    methods: ["POST"]
    pattern: '/extension/authorize'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/extension/authorize_extension_validator').authorizeExtensionValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/extension/authorize_extension_validator').authorizeExtensionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/extension/authorize_extension_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/extension/authorize_extension_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/extension/authorize_extension_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'user.api-tokens.store': {
    methods: ["POST"]
    pattern: '/user/api-tokens'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user/token/create_api_token').createApiTokenValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user/token/create_api_token').createApiTokenValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/user/create_api_token_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/user/create_api_token_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/user/create_api_token_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'user.api-tokens.destroy': {
    methods: ["DELETE"]
    pattern: '/user/api-tokens/:tokenId'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user/token/delete_api_token').deleteApiTokenValidator)>>
      paramsTuple: [ParamValue]
      params: { tokenId: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/user/token/delete_api_token').deleteApiTokenValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/user/delete_api_token_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/user/delete_api_token_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/user/delete_api_token_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'user.sessions.destroy': {
    methods: ["DELETE"]
    pattern: '/user/sessions/:publicId'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user/session/delete_session').deleteSessionValidator)>>
      paramsTuple: [ParamValue]
      params: { publicId: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/user/session/delete_session').deleteSessionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/user/delete_session_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/user/delete_session_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/user/delete_session_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.login': {
    methods: ["GET","HEAD"]
    pattern: '/login'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/login_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/login_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/login_controller').default['render']>>>
    }
  }
  'auth.login.submit': {
    methods: ["POST"]
    pattern: '/login'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/login_validator').loginValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/login_validator').loginValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/login_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/login_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/login_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.register': {
    methods: ["GET","HEAD"]
    pattern: '/register'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/register_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/register_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/register_controller').default['render']>>>
    }
  }
  'auth.register.submit': {
    methods: ["POST"]
    pattern: '/register'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/register_validator').registerValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/register_validator').registerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/register_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/register_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/register_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.password.forgot': {
    methods: ["GET","HEAD"]
    pattern: '/forgot-password'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/request_password_reset_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/request_password_reset_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/request_password_reset_controller').default['render']>>>
    }
  }
  'auth.password.forgot.submit': {
    methods: ["POST"]
    pattern: '/forgot-password'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/email_address_validator').emailAddressValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/email_address_validator').emailAddressValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/request_password_reset_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/request_password_reset_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/request_password_reset_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.verification.resend': {
    methods: ["POST"]
    pattern: '/resend-verification'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/email_address_validator').emailAddressValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/email_address_validator').emailAddressValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/resend_verification_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/resend_verification_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/resend_verification_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.verify-email': {
    methods: ["GET","HEAD"]
    pattern: '/verify-email/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { token: ParamValue }
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/auth/one_time_token_validator').oneTimeTokenValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/verify_email_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/verify_email_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/verify_email_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.password.reset': {
    methods: ["GET","HEAD"]
    pattern: '/reset-password/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { token: ParamValue }
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/auth/one_time_token_validator').oneTimeTokenValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/reset_password_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/reset_password_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/reset_password_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.password.reset.submit': {
    methods: ["POST"]
    pattern: '/reset-password/:token'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/one_time_token_validator').oneTimeTokenValidator)>|InferInput<(typeof import('#validators/auth/new_password_validator').newPasswordValidator)>>
      paramsTuple: [ParamValue]
      params: { token: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/one_time_token_validator').oneTimeTokenValidator)>|InferInput<(typeof import('#validators/auth/new_password_validator').newPasswordValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/reset_password_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/reset_password_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/reset_password_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.email.change.confirm': {
    methods: ["GET","HEAD"]
    pattern: '/confirm-email-change/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { token: ParamValue }
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/auth/one_time_token_validator').oneTimeTokenValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/confirm_email_change_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/confirm_email_change_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/confirm_email_change_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.email.change.cancel': {
    methods: ["GET","HEAD"]
    pattern: '/cancel-email-change/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { token: ParamValue }
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/auth/one_time_token_validator').oneTimeTokenValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/cancel_email_change_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/cancel_email_change_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/cancel_email_change_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.reactivate': {
    methods: ["GET","HEAD"]
    pattern: '/reactivate'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/reactivate_account_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/reactivate_account_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/reactivate_account_controller').default['render']>>>
    }
  }
  'auth.reactivate.submit': {
    methods: ["POST"]
    pattern: '/reactivate'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/reactivate_account_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/reactivate_account_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/reactivate_account_controller').default['execute']>>>
    }
  }
  'auth.reactivate.decline': {
    methods: ["POST"]
    pattern: '/reactivate/decline'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/decline_account_reactivation_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/decline_account_reactivation_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/decline_account_reactivation_controller').default['execute']>>>
    }
  }
  'auth': {
    methods: ["GET","HEAD"]
    pattern: '/auth/google'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/start_google_auth_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/start_google_auth_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/start_google_auth_controller').default['execute']>>>
    }
  }
  'auth.callback': {
    methods: ["GET","HEAD"]
    pattern: '/auth/callback'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/handle_oauth_callback_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/handle_oauth_callback_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/handle_oauth_callback_controller').default['execute']>>>
    }
  }
  'auth.logout': {
    methods: ["POST"]
    pattern: '/auth/logout'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/logout_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/logout_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/logout_controller').default['execute']>>>
    }
  }
  'auth.sudo': {
    methods: ["GET","HEAD"]
    pattern: '/sudo'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/confirm_sudo_mode_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/confirm_sudo_mode_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/confirm_sudo_mode_controller').default['render']>>>
    }
  }
  'auth.sudo.submit': {
    methods: ["POST"]
    pattern: '/sudo'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/sudo_confirmation_validator').sudoConfirmationValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/sudo_confirmation_validator').sudoConfirmationValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/confirm_sudo_mode_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/confirm_sudo_mode_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/confirm_sudo_mode_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.sudo.google': {
    methods: ["GET","HEAD"]
    pattern: '/sudo/google'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/confirm_sudo_mode_with_google_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/confirm_sudo_mode_with_google_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/confirm_sudo_mode_with_google_controller').default['execute']>>>
    }
  }
  'auth.password.set': {
    methods: ["POST"]
    pattern: '/account/password'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/new_password_validator').newPasswordValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/new_password_validator').newPasswordValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/set_password_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/set_password_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/set_password_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.password.change': {
    methods: ["PUT"]
    pattern: '/account/password'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/new_password_validator').newPasswordValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/new_password_validator').newPasswordValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/change_password_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/change_password_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/change_password_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.email.change': {
    methods: ["POST"]
    pattern: '/account/email'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/request_email_change_validator').requestEmailChangeValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/request_email_change_validator').requestEmailChangeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/request_email_change_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/request_email_change_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/request_email_change_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.provider.google.link': {
    methods: ["GET","HEAD"]
    pattern: '/account/providers/google'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/link_provider_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/link_provider_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/link_provider_controller').default['execute']>>>
    }
  }
  'auth.provider.unlink': {
    methods: ["DELETE"]
    pattern: '/account/providers/:provider'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/auth/auth_provider_validator').authProviderValidator)>>
      paramsTuple: [ParamValue]
      params: { provider: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/auth/auth_provider_validator').authProviderValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth/unlink_provider_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth/unlink_provider_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth/unlink_provider_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-collections.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/collections'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/collections/show_collections_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/collections/show_collections_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/collections/show_collections_controller').default['render']>>>
    }
  }
  'api-collections.create': {
    methods: ["POST"]
    pattern: '/api/v1/collections'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/create_collection_validator').createCollectionValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/create_collection_validator').createCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/collections/create_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/collections/create_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/collections/create_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-collections.update': {
    methods: ["PUT"]
    pattern: '/api/v1/collections/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/update_collection_validator').updateCollectionValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/update_collection_validator').updateCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/collections/update_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/collections/update_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/collections/update_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-collections.delete': {
    methods: ["DELETE"]
    pattern: '/api/v1/collections/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/delete_collection_validator').deleteCollectionValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/delete_collection_validator').deleteCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/collections/delete_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/collections/delete_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/collections/delete_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-collections.reorder-owned': {
    methods: ["PUT"]
    pattern: '/api/v1/collections/owned/reorder'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/reorder_collections_validator').reorderCollectionsValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/reorder_collections_validator').reorderCollectionsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/collections/reorder_owned_collections_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/collections/reorder_owned_collections_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/collections/reorder_owned_collections_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-collections.reorder-followed': {
    methods: ["PUT"]
    pattern: '/api/v1/collections/followed/reorder'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/reorder_followed_collections_validator').reorderFollowedCollectionsValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/reorder_followed_collections_validator').reorderFollowedCollectionsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/collections/reorder_followed_collections_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/collections/reorder_followed_collections_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/collections/reorder_followed_collections_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-collections.reorder-links': {
    methods: ["PUT"]
    pattern: '/api/v1/collections/:id/links/reorder'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/collections/reorder_collection_links_validator').reorderCollectionLinksValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/collections/reorder_collection_links_validator').reorderCollectionLinksValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/collections/reorder_collection_links_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/collections/reorder_collection_links_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/collections/reorder_collection_links_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-favorites.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/links/favorites'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/links/show_favorite_links_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/links/show_favorite_links_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/links/show_favorite_links_controller').default['render']>>>
    }
  }
  'api-health.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/health'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/health/show_health_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/health/show_health_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/health/show_health_controller').default['render']>>>
    }
  }
  'api-links.create': {
    methods: ["POST"]
    pattern: '/api/v1/links'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/create_link_api_validator').createLinkApiValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/links/create_link_api_validator').createLinkApiValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/links/create_link_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/links/create_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/links/create_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-links.update': {
    methods: ["PUT"]
    pattern: '/api/v1/links/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/update_link_validator').updateLinkValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/update_link_validator').updateLinkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/links/update_link_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/links/update_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/links/update_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-links.delete': {
    methods: ["DELETE"]
    pattern: '/api/v1/links/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/delete_link_validator').deleteLinkValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/delete_link_validator').deleteLinkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/links/delete_link_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/links/delete_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/links/delete_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-links.move-to-collection': {
    methods: ["PUT"]
    pattern: '/api/v1/links/:id/collection'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/move_link_validator').moveLinkValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/move_link_validator').moveLinkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/links/move_link_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/links/move_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/links/move_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-links.add-to-collection': {
    methods: ["POST"]
    pattern: '/api/v1/links/:id/collections'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/add_link_to_collection_validator').addLinkToCollectionValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/add_link_to_collection_validator').addLinkToCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/links/add_link_to_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/links/add_link_to_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/links/add_link_to_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-links.record-visit': {
    methods: ["POST"]
    pattern: '/api/v1/links/:id/visits'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/visit_link_validator').visitLinkValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/visit_link_validator').visitLinkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/links/record_link_visit_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/links/record_link_visit_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/links/record_link_visit_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-mcp.handle': {
    methods: ["POST"]
    pattern: '/api/mcp'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/mcp/handle_mcp_request_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/mcp/handle_mcp_request_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/mcp/handle_mcp_request_controller').default['execute']>>>
    }
  }
  'api-mcp.stream': {
    methods: ["GET","HEAD"]
    pattern: '/api/mcp'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/mcp/handle_mcp_request_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/mcp/handle_mcp_request_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/mcp/handle_mcp_request_controller').default['execute']>>>
    }
  }
  'api-mcp.close': {
    methods: ["DELETE"]
    pattern: '/api/mcp'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/mcp/handle_mcp_request_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/mcp/handle_mcp_request_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/mcp/handle_mcp_request_controller').default['execute']>>>
    }
  }
  'api-sync.delta': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/sync'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/sync/sync_delta_validator').syncDeltaValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/sync/show_sync_delta_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/sync/show_sync_delta_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/sync/show_sync_delta_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api-tokens.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tokens/check'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/tokens/check_api_token_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/tokens/check_api_token_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/tokens/check_api_token_controller').default['render']>>>
    }
  }
  'api-tokens.revoke-current': {
    methods: ["DELETE"]
    pattern: '/api/v1/tokens/current'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/api/tokens/revoke_current_api_token_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/api/tokens/revoke_current_api_token_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/api/tokens/revoke_current_api_token_controller').default['execute']>>>
    }
  }
  'link.record-visit': {
    methods: ["POST"]
    pattern: '/l/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/visit_link_validator').visitLinkValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/visit_link_validator').visitLinkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/links/record_link_visit_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/links/record_link_visit_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/links/record_link_visit_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'link.index': {
    methods: ["GET","HEAD"]
    pattern: '/links'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/links/show_links_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/links/show_links_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/links/show_links_controller').default['render']>>>
    }
  }
  'link.create': {
    methods: ["POST"]
    pattern: '/links'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/create_link_validator').createLinkValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/links/create_link_validator').createLinkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/links/create_link_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/links/create_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/links/create_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'link.edit': {
    methods: ["PUT"]
    pattern: '/links/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/update_link_validator').updateLinkValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/update_link_validator').updateLinkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/links/update_link_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/links/update_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/links/update_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'link.toggle-favorite': {
    methods: ["PUT"]
    pattern: '/links/:id/favorite'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/update_favorite_link_validator').updateLinkFavoriteStatusValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/update_favorite_link_validator').updateLinkFavoriteStatusValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/links/toggle_link_favorite_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/links/toggle_link_favorite_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/links/toggle_link_favorite_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'link.refresh-favicon': {
    methods: ["POST"]
    pattern: '/links/:id/favicon/refresh'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/refresh_link_favicon_validator').refreshLinkFaviconValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/refresh_link_favicon_validator').refreshLinkFaviconValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/links/refresh_link_favicon_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/links/refresh_link_favicon_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/links/refresh_link_favicon_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'link.move-to-collection': {
    methods: ["PUT"]
    pattern: '/links/:id/collection'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/move_link_validator').moveLinkValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/move_link_validator').moveLinkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/links/move_link_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/links/move_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/links/move_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'link.add-to-collection': {
    methods: ["POST"]
    pattern: '/links/:id/collections'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/add_link_to_collection_validator').addLinkToCollectionValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/add_link_to_collection_validator').addLinkToCollectionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/links/add_link_to_collection_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/links/add_link_to_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/links/add_link_to_collection_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'link.delete': {
    methods: ["DELETE"]
    pattern: '/links/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/links/delete_link_validator').deleteLinkValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/links/delete_link_validator').deleteLinkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/links/delete_link_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/links/delete_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/links/delete_link_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'favicon': {
    methods: ["GET","HEAD"]
    pattern: '/favicon'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/favicons/render_favicon_validator').renderFaviconValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/favicons/show_favicon_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/favicons/show_favicon_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/favicons/show_favicon_controller').default['render']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'user.settings': {
    methods: ["GET","HEAD"]
    pattern: '/user/settings'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/user_settings/show_user_settings_controller').default['render']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/user_settings/show_user_settings_controller').default['render']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/user_settings/show_user_settings_controller').default['render']>>>
    }
  }
  'user.settings.export': {
    methods: ["GET","HEAD"]
    pattern: '/user/settings/export'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/user_settings/export_user_data_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/user_settings/export_user_data_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/user_settings/export_user_data_controller').default['execute']>>>
    }
  }
  'user.settings.import': {
    methods: ["POST"]
    pattern: '/user/settings/import'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user_settings/import_file_validator').importFileValidator)>|InferInput<(typeof import('#validators/user_settings/import_data_validator').importDataValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user_settings/import_file_validator').importFileValidator)>|InferInput<(typeof import('#validators/user_settings/import_data_validator').importDataValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/user_settings/import_user_data_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/user_settings/import_user_data_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/user_settings/import_user_data_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'user.settings.rename': {
    methods: ["PUT"]
    pattern: '/user/settings/account'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user_settings/rename_account_validator').renameAccountValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user_settings/rename_account_validator').renameAccountValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/user_settings/rename_account_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/user_settings/rename_account_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/user_settings/rename_account_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'user.settings.landing_page': {
    methods: ["PUT"]
    pattern: '/user/settings/landing-page'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user_settings/update_landing_page_validator').updateLandingPageValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user_settings/update_landing_page_validator').updateLandingPageValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/user_settings/update_landing_page_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/user_settings/update_landing_page_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/user_settings/update_landing_page_controller').default['execute']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'user.settings.delete': {
    methods: ["DELETE"]
    pattern: '/user/settings/account'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/user_settings/delete_user_account_controller').default['execute']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/user_settings/delete_user_account_controller').default['execute']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/user_settings/delete_user_account_controller').default['execute']>>>
    }
  }
}

export namespace Route {
  export type Request<Name extends keyof typeof routes> = RouteWithRegistry.Request<typeof routes, Name>
  export type Response<Name extends keyof typeof routes> = RouteWithRegistry.Response<typeof routes, Name>
  export type Params<Name extends keyof typeof routes> = RouteWithRegistry.Params<typeof routes, Name>
  export type Body<Name extends keyof typeof routes> = RouteWithRegistry.Body<typeof routes, Name>
  export type Query<Name extends keyof typeof routes> = RouteWithRegistry.Query<typeof routes, Name>
  export type Error<Name extends keyof typeof routes> = RouteWithRegistry.Error<typeof routes, Name>
}

export namespace Path {
  export type Request<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Request<typeof routes, M, P>
  export type Response<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Response<typeof routes, M, P>
  export type Params<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Params<typeof routes, M, P>
  export type Body<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Body<typeof routes, M, P>
  export type Query<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Query<typeof routes, M, P>
  export type Error<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Error<typeof routes, M, P>
}
