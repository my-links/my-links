import { HttpContext } from '@adonisjs/core/http';
import { BaseSerializer } from '@adonisjs/core/transformers';

/**
 * Pagination metadata Lucid paginators serialize into, as checked by
 * `isLucidPaginatorMetaData`.
 */
interface PaginationMetaData {
	total: number;
	perPage: number;
	currentPage: number;
	lastPage: number;
	firstPage: number;
	pageName?: string;
	firstPageUrl: string;
	lastPageUrl: string;
	nextPageUrl: string | null;
	previousPageUrl: string | null;
}

/**
 * Custom serializer for API responses that ensures consistent JSON structure
 * across all API endpoints. Wraps response data in a 'data' property and handles
 * pagination metadata for Lucid ORM query results.
 */
class ApiSerializer extends BaseSerializer<{
	Wrap: 'data';
	PaginationMetaData: PaginationMetaData;
}> {
	/**
	 * Wraps all serialized data under this key in the response object.
	 * Example: { data: [...] } instead of returning raw arrays/objects
	 */
	wrap: 'data' = 'data' as const;

	/**
	 * Validates and defines pagination metadata structure for paginated responses.
	 * Ensures that pagination info from Lucid queries is properly formatted.
	 *
	 * @throws Error if metadata doesn't match Lucid's pagination structure
	 */
	definePaginationMetaData(metaData: unknown): PaginationMetaData {
		if (!this.isLucidPaginatorMetaData(metaData)) {
			throw new Error(
				'Invalid pagination metadata. Expected metadata to contain Lucid pagination keys'
			);
		}
		return metaData;
	}
}

/**
 * Single instance of ApiSerializer used across the application
 */
const serializer = new ApiSerializer();
const serialize = serializer.serialize.bind(
	serializer
) as ApiSerializer['serialize'] & {
	withoutWrapping: ApiSerializer['serializeWithoutWrapping'];
};
serialize.withoutWrapping =
	serializer.serializeWithoutWrapping.bind(serializer);

/**
 * Adds the serialize method to all HttpContext instances.
 * Usage in controllers: return ctx.serialize(data)
 * This ensures all API responses follow the same structure with data wrapping.
 */
HttpContext.instanceProperty('serialize', serialize);

/**
 * Module augmentation to add the serialize method to HttpContext.
 * This allows controllers to use ctx.serialize() for consistent API responses.
 */
declare module '@adonisjs/core/http' {
	export interface HttpContext {
		serialize: typeof serialize;
	}
}
