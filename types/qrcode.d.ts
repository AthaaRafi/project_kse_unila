declare module "qrcode" {
  type QrCodeOptions = {
    type?: "svg" | "utf8" | "terminal";
    width?: number;
    margin?: number;
    color?: {
      dark?: string;
      light?: string;
    };
  };

  const QRCode: {
    toString(value: string, options?: QrCodeOptions): Promise<string>;
  };

  export default QRCode;
}
