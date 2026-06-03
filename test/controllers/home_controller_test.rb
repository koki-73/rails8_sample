require "test_helper"

class HomeControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get root_url

    assert_response :success
    assert_select "body", /Rails 8 Sample App/
    assert_select "button", "Primary Action"
  end
end
