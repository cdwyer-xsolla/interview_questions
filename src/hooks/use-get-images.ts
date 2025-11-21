const placeholder_images = [
  {
    id: 1,
    url: "https://placehold.co/400x600/6939F9/A6F20D.png?text=Xsolla%201",
  },
  {
    id: 2,
    url: "https://placehold.co/400x600/6939F9/A6F20D.png?text=Xsolla%202",
  },
  {
    id: 3,
    url: "https://placehold.co/400x600/6939F9/A6F20D.png?text=Xsolla%203",
  },
  {
    id: 4,
    url: "https://placehold.co/400x600/6939F9/A6F20D.png?text=Xsolla%204",
  },
  {
    id: 5,
    url: "https://placehold.co/400x600/6939F9/A6F20D.png?text=Xsolla%205",
  },
  {
    id: 6,
    url: "https://placehold.co/400x600/6939F9/A6F20D.png?text=Xsolla%206",
  },
];

const TOTAL_IMAGES = 25;

export const getImages = async (page: number = 0, limit: number = 6) => {
    const startIndex = page * limit;

    if (startIndex >= TOTAL_IMAGES) {
        return {
            data: [[]],
            page,
            nextPage: null,
            hasNextPage: false,
        }
    }

    const remaining = TOTAL_IMAGES - startIndex;
    const itemsToReturn = Math.min(limit, remaining);
    const data = Array.from({ length: itemsToReturn }, (_, index) => ({
        id: startIndex + index + 1,
        url: `https://placehold.co/400x600/6939F9/A6F20D.png?text=Xsolla%20${startIndex + index + 1}`,
    }));

    const hasNextPage = startIndex + itemsToReturn < TOTAL_IMAGES;

    return {
        data: [data],
        page,
        nextPage: hasNextPage ? page + 1 : null,
        hasNextPage,
    }
}

export const useGetImages = () => {
    return placeholder_images;
}