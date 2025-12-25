"use client";
import { passwordHasher } from "@/utils/passwordHasher";
import { Button, Card, Form, Input, message } from "antd";
import "@ant-design/v5-patch-for-react-19";
import axios from "axios";
import Link from "next/link";
import { BASE_URL } from "@/utils/config";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function InterceptedLoginModal() {
  const [messageApi, contextHolder] = message.useMessage();
  const { user, login } = useAuth();
  const [form] = Form.useForm();

  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  return (
    <div
      className="fixed min-h-screen inset-0 z-50 flex items-center justify-center bg-black"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-lg bg-white p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {contextHolder}
        <Card className="h-auto login-card">
          <Form
            form={form}
            onFinish={async (value) => {
              // value.password = await passwordHasher(value.password);
              //console.log(value);
              axios
                .post(`${BASE_URL}/login`, value)
                .then((res) => {
                  console.log(res, "is response");
                  login(res.data.token);
                  form.resetFields();
                  messageApi.open({
                    type: "success",
                    content: "احراز هویت با موفقیت انجام شد!",
                  });
                })
                .catch((err) => {
                  messageApi.open({
                    type: "error",
                    content: "مشکلی رخ داده است!",
                  });
                  form.resetFields();
                  console.log(err);
                });
            }}
            onFinishFailed={(err) => {
              console.log(err);
              messageApi.open({
                type: "error",
                content: "مشکلی رخ داده است!",
              });
            }}
            layout="vertical"
          >
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "نام کاربری خود را وارد کنید!",
                },
              ]}
              name={"username"}
              label="نام کاربری"
            >
              <Input />
            </Form.Item>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "رمزعبور خود را وارد کنید!",
                },
              ]}
              name={"password"}
              label="رمزعبور"
            >
              <Input.Password type="password" />
            </Form.Item>
            <Form.Item>
              <Button htmlType="submit" block color="primary">
                ورود
              </Button>
            </Form.Item>
          </Form>
          <Link href={"/register"} className="!text-gray-500">
            ثبت نام کنید
          </Link>
        </Card>
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
          aria-label="Close modal"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
