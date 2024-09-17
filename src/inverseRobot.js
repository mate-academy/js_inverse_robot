'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotOldValues = Object.values(robot);

  if (robotOldValues
    .find((item, index, arr) => index !== arr.indexOf(item))) {
    return null;
  }

  const inverseArrFromObj = Object.entries(robot)
    .map(arrKeyValue => [arrKeyValue[1], arrKeyValue[0]]);

  return Object.fromEntries(inverseArrFromObj);
}

module.exports = inverseRobot;
