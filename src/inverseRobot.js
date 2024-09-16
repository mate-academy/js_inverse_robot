'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const swap = {};
  let isNull = false;

  Object.keys(robot).forEach((element) => {
    const key = robot[element];

    if (!swap[key]) {
      swap[key] = element;
    } else {
      isNull = true;
    }
  });

  return isNull ? null : swap;
}

module.exports = inverseRobot;
