export const createDakshinaIntent = async ({
  amount,
  currency = 'USD',
  gateway = 'dakshina_demo',
  referenceType,
  referenceId,
}) => {
  return {
    gateway,
    gatewayTransactionId: `VD_TXN_${Date.now()}_${Math.floor(Math.random() * 9000 + 1000)}`,
    amount,
    currency,
    referenceType,
    referenceId,
    status: 'succeeded',
    paidAt: new Date().toISOString(),
  };
};
