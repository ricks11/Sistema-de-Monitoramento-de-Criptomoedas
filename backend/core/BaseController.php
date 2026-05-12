<?php

namespace Core;

abstract class BaseController {
    protected function response($data, $status = 200) {
        return Response::json($data, $status);
    }

    protected function getRequestBody() {
        $request = new Request();
        return $request->getBody();
    }
}
