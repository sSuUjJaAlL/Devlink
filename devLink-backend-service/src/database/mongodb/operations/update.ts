class Update {
  public async updateOperation<T>(
    key: string,
    value: T,
    updatePayload: object,
    model: any
  ) {
    const updateResult = await model.updateOne(
      {
        [`${key}`]: value,
      },
      {
        ...updatePayload,
      },
      { $new: true }
    );

    return updateResult;
  }

  public async updateOperationBasedArray<T, K>(
    key: string,
    value: T,
    keyArray: string,
    valueArray: K,
    model: any
  ) {
    const updateResult = await model.updateOne(
      {
        [key]: value,
      },
      {
        $push: {
          [keyArray]: valueArray,
        },
      }
    );

    return updateResult;
  }
}

const getUpdateInstance = (): Update => {
  return new Update();
};

export default getUpdateInstance;
